export type LivePlatform = "bilibili" | "youtube";

export interface LiveRoomConfig {
	platform: LivePlatform;
	/** Bilibili 房间号，或 YouTube videoId */
	id: string;
	name?: string;
	/** 站内直播列表分区，例如 DOTA2、英雄联盟 */
	category?: string;
	cover?: string;
	description?: string;
}

export interface LiveRoom extends LiveRoomConfig {
	/** 解析后的规范房间号或 videoId */
	canonicalId: string;
	title: string;
	anchorName: string;
	coverUrl: string;
	areaName: string;
	/** -1=状态未知，0=未开播，1=直播中，2=轮播中 */
	liveStatus: -1 | 0 | 1 | 2;
	online: number;
	metadataState: "ready" | "fallback";
	/** 官方页面外链 */
	roomUrl: string;
	/** 站内嵌播放器地址；为空时只提供外链 */
	playerUrl: string | null;
	/** 状态或检测能力说明（例如 YouTube 未配置 API key） */
	statusNote?: string;
}
