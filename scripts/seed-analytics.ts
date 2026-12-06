import { config } from "dotenv";

config({ path: ".env.local" });

const SEED_MARKER = "MW_ANALYTICS_DEMO_SEED";

const referrers = [
    "https://www.google.com/search?q=example",
    "https://www.google.com/search?q=shortener",
    "https://www.reddit.com/",
    "https://www.youtube.com/",
    "https://twitter.com/",
    "https://www.linkedin.com/",
    null,
];

const userAgents = [
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile Safari/604.1",
    "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36",
];

function randomItem<T>(items: T[]): T {
    return items[Math.floor(Math.random() * items.length)];
}

async function main() {
    const { prisma } = await import("../lib/prisma");

    try {
        const now = new Date();

        const startDate = new Date(now);
        startDate.setUTCHours(0, 0, 0, 0);
        startDate.setUTCDate(startDate.getUTCDate() - 6);

        // Remove only our previous demo events within the current window.
        const deleted = await prisma.clickEvent.deleteMany({
            where: {
                clickedAt: {
                    gte: startDate,
                },
                userAgent: {
                    contains: SEED_MARKER,
                },
            },
        });

        console.log(`Removed ${deleted.count} previous demo events.`);

        const links = await prisma.link.findMany({
            select: {
                id: true,
                createdAt: true,
            },
        });

        if (links.length === 0) {
            console.log("No links found. Create some links first.");
            return;
        }

        const events = [];

        for (const link of links) {
            const earliestDate =
                link.createdAt > startDate ? link.createdAt : startDate;

            if (earliestDate >= now) continue;

            const clickCount = Math.floor(Math.random() * 501) + 50;

            for (let i = 0; i < clickCount; i++) {
                const randomTimestamp =
                    earliestDate.getTime() +
                    Math.random() * (now.getTime() - earliestDate.getTime());

                events.push({
                    linkId: link.id,
                    clickedAt: new Date(randomTimestamp),
                    referrer: randomItem(referrers),
                    userAgent: `${randomItem(userAgents)} ${SEED_MARKER}`,
                });
            }
        }

        if (events.length === 0) {
            console.log("No eligible links available for seeding.");
            return;
        }

        const result = await prisma.clickEvent.createMany({
            data: events,
        });

        console.log(`Successfully inserted ${result.count} demo click events.`);
        console.log(`Links processed: ${links.length}`);
    } finally {
        await prisma.$disconnect();
    }
}

main().catch((error) => {
    console.error("Analytics seeding failed:", error);
    process.exitCode = 1;
});
