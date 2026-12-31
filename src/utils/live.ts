import type { LivePlatform, LiveRoom, LiveRoomConfig } from "@/types/live";
import { loadBilibiliLiveRooms } from "./bilibili-live";

interface YouTubeOEmbed {
	title?: string;
	author_name?: string;
	thumbnail_url?: string;
}

interface YouTubeApiResponse {
	items?: Array<{
		snippet?: {
			title?: string;
			channelTitle?: string;
			thumbnails?: Record<
				string,
				{ url?: string } | undefined
			>;
		};
		liveStreamingDetails?: {
			concurrentViewers?: string;
		};
	}>;
}

export async function loadLiveRooms(
	configs: LiveRoomConfig[],
): Promise<LiveRoom[]> {
	const entries = configs.map((config, index) => ({
		index,
		room: createBaseRoom(config),
	}));
	const bilibili = entries.filter((entry) => entry.room.platform === "bilibili");
	const youtube = entries.filter((entry) => entry.room.platform === "youtube");

	const [loadedBilibili, loadedYoutube] = await Promise.all([
		loadBilibiliLiveRooms(bilibili.map((entry) => entry.room)),
		Promise.all(youtube.map((entry) => loadYouTubeLiveRoom(entry.room))),
	]);

	const byIndex = new Map<number, LiveRoom>();
	let bi = 0;
	let yi = 0;
	for (const entry of entries) {
		if (entry.room.platform === "bilibili") {
			byIndex.set(entry.index, loadedBilibili[bi++] ?? entry.room);
		} else {
			byIndex.set(entry.index, loadedYoutube[yi++] ?? entry.room);
		}
	}
	return entries.map((entry) => byIndex.get(entry.index) ?? entry.room);
}

function createBaseRoom(config: LiveRoomConfig): LiveRoom {
	const id = String(config.id).trim();
	const platform: LivePlatform = config.platform === "youtube" ? "youtube" : "bilibili";
	return {
		...config,
		platform,
		id,
		canonicalId: id,
		title: config.name || `直播间 ${id}`,
		anchorName: config.name || (platform === "youtube" ? "YouTube 主播" : "Bilibili 主播"),
		coverUrl: config.cover || "",
		areaName: config.category?.trim() || (platform === "youtube" ? "YouTube 直播" : "Bilibili 直播"),
		liveStatus: -1,
		online: 0,
		metadataState: "fallback",
		roomUrl:
			platform === "youtube"
				? `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`
				: `https://live.bilibili.com/${encodeURIComponent(id)}`,
		playerUrl:
			platform === "youtube"
				? `https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1`
				: null,
	};
}

async function loadYouTubeLiveRoom(room: LiveRoom): Promise<LiveRoom> {
	const videoId = encodeURIComponent(room.id);
	const base: LiveRoom = {
		...room,
		roomUrl: `https://www.youtube.com/watch?v=${videoId}`,
		playerUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`,
	};

	const apiKey = process.env.YOUTUBE_API_KEY?.trim();
	if (apiKey) {
		try {
			const endpoint = new URL("https://www.googleapis.com/youtube/v3/videos");
			endpoint.searchParams.set("part", "snippet,liveStreamingDetails");
			endpoint.searchParams.set("id", room.id);
			endpoint.searchParams.set("key", apiKey);
			const data = await fetchJson<YouTubeApiResponse>(endpoint);
			const item = data.items?.[0];
			if (item) {
				const thumbnails = item.snippet?.thumbnails ?? {};
				const cover =
					thumbnails.high?.url ||
					thumbnails.medium?.url ||
					thumbnails.default?.url ||
					room.cover;
				return {
					...base,
					title: item.snippet?.title || room.name || base.title,
					anchorName: room.name || item.snippet?.channelTitle || base.anchorName,
					coverUrl: cover || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
					liveStatus: item.liveStreamingDetails?.concurrentViewers !== undefined ? 1 : 0,
					online: Number(item.liveStreamingDetails?.concurrentViewers ?? 0),
					metadataState: "ready",
				};
			}
		} catch (error) {
			console.warn(`[YouTube Live] API lookup failed for ${room.id}`, error);
		}
	}

	try {
		const endpoint = new URL("https://www.youtube.com/oembed");
		endpoint.searchParams.set("url", base.roomUrl);
		endpoint.searchParams.set("format", "json");
		const data = await fetchJson<YouTubeOEmbed>(endpoint);
		return {
			...base,
			title: data.title || room.name || base.title,
			anchorName: room.name || data.author_name || base.anchorName,
			coverUrl:
				data.thumbnail_url ||
				room.cover ||
				`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
			liveStatus: -1,
			online: 0,
			metadataState: "ready",
			statusNote: apiKey
				? "暂未获取到直播状态"
				: "未配置 YOUTUBE_API_KEY，开播状态需打开播放器查看",
		};
	} catch (error) {
		console.warn(`[YouTube Live] oEmbed lookup failed for ${room.id}`, error);
		return {
			...base,
			coverUrl: room.cover || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
			metadataState: "fallback",
			statusNote: apiKey
				? "暂未获取到直播状态"
				: "未配置 YOUTUBE_API_KEY，开播状态需打开播放器查看",
		};
	}
}

async function fetchJson<T>(endpoint: URL): Promise<T> {
	for (let attempt = 0; attempt < 2; attempt++) {
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 8000);
		try {
			const response = await fetch(endpoint, {
				headers: {
					Accept: "application/json",
					"User-Agent":
						"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/141 Safari/537.36",
				},
				signal: controller.signal,
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			return (await response.json()) as T;
		} catch (error) {
			if (attempt === 1) throw error;
			await new Promise((resolve) => setTimeout(resolve, 500));
		} finally {
			clearTimeout(timeout);
		}
	}
	throw new Error(`Failed to fetch ${endpoint}`);
}
