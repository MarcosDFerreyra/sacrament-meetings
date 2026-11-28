
import Link from "next/link";
import { Show } from "@clerk/nextjs";
import MeetingCard from "@/components/MeetingCard";
import { MeetingSearch } from "@/components/MeetingSearch";
import { Pagination } from "@/components/Pagination";
import { getMeetings, getMeetingsTotalPages } from "@/lib/meeting-db";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Meetings',
    description: 'Sacrament meeting programs for Florencio Varela Ward, including the current week and past meetings.',
};


export default async function MeetingsPage(props: { searchParams?: Promise<{ query?: string; page?: string }>}) {

    const searchParams = await props.searchParams;
    const query = searchParams?.query || "";
    const currentPage = Number(searchParams?.page) || 1;

    const meetings = await getMeetings(query, currentPage)
    const totalPages = await getMeetingsTotalPages(query);
    return (
        <div className="space-y-3">
            <div className="mb-4 flex items-center justify-between gap-4">
                <h1 className="text-3xl font-bold text-brand">All Meetings</h1>
                <Show when="signed-in">
                    <Link
                        href="/meetings/new"
                        className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                        New Meeting
                    </Link>
                </Show>
            </div>
            <MeetingSearch/>
            {meetings.map((meeting) => (
                <MeetingCard key={meeting.id} meeting={meeting} />
            ))}
            <Pagination totalPages={totalPages} />
        </div>
    );
}