import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const cfHandle = 'DIAMONDHEAD_13';
        const [userRes, ratingRes, statusRes] = await Promise.all([
            fetch(`https://codeforces.com/api/user.info?handles=${cfHandle}`, { next: { revalidate: 3600 } }),
            fetch(`https://codeforces.com/api/user.rating?handle=${cfHandle}`, { next: { revalidate: 3600 } }),
            fetch(`https://codeforces.com/api/user.status?handle=${cfHandle}`, { next: { revalidate: 3600 } })
        ]);

        const [userData, ratingData, statusData] = await Promise.all([
            userRes.ok ? userRes.json() : null,
            ratingRes.ok ? ratingRes.json() : null,
            statusRes.ok ? statusRes.json() : null,
        ]);

        return NextResponse.json({ userData, ratingData, statusData });
    } catch (error) {
        console.error('Error fetching Codeforces stats:', error);
        return NextResponse.json(
            { error: 'Failed to fetch Codeforces statistics' },
            { status: 500 }
        );
    }
}
