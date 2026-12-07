import { getEmDashEntry } from "emdash";

export type RuumAgendaItem = { time?: string; title?: string; detail?: string };
export type RuumAgendaBlock = {
	title?: string;
	items?: RuumAgendaItem[];
	visitSlots?: string[];
};
type RuumAgendaContent = {
	exhibitions?: Record<string, RuumAgendaBlock>;
	default?: RuumAgendaBlock;
};

export async function getRuumAgenda(exhibitionId: string): Promise<RuumAgendaBlock | undefined> {
	try {
		const { entry } = await getEmDashEntry("teenueng_pages", "ruum-agenda");
		const content = entry?.data.content as RuumAgendaContent | undefined;
		return content?.exhibitions?.[exhibitionId] ?? content?.default;
	} catch {
		return undefined;
	}
}
