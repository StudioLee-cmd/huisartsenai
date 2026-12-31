"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/administratie-huisartsenpraktijk-uren-terugwinnen.jpg": "/images/blog/administratie-huisartsenpraktijk-uren-terugwinnen-2.jpg",
    "/images/blog/afspraak-herinneringen-huisarts.jpg": "/images/blog/afspraak-herinneringen-huisarts-2.jpg",
    "/images/blog/ai-chatbot-huisartsenpraktijk-4-vragen-veilig-automatiseren.jpg": "/images/blog/ai-chatbot-huisartsenpraktijk-4-vragen-veilig-automatiseren-2.jpg",
    "/images/blog/ai-chatbot-trainen-huisartsenpraktijk-data.jpg": "/images/blog/ai-chatbot-trainen-huisartsenpraktijk-data-2.jpg",
    "/images/blog/ai-telefonist-trainen-huisartsenpraktijk-medicijnnamen.jpg": "/images/blog/ai-telefonist-trainen-huisartsenpraktijk-medicijnnamen-2.jpg",
    "/images/blog/ai-verordening-huisartsenpraktijk-ai-telefonist-chatbot.jpg": "/images/blog/ai-verordening-huisartsenpraktijk-ai-telefonist-chatbot-2.jpg",
    "/images/blog/ai-verslaglegging-consult-huisartsenpraktijk.jpg": "/images/blog/ai-verslaglegging-consult-huisartsenpraktijk-2.jpg",
    "/images/blog/avg-patientfotos-toestemming-huisartsenpraktijk.jpg": "/images/blog/avg-patientfotos-toestemming-huisartsenpraktijk-2.jpg",
    "/images/blog/avondbandje-huisartsenpost-kosten-uitleggen.jpg": "/images/blog/avondbandje-huisartsenpost-kosten-uitleggen-2.jpg",
    "/images/blog/b2b-keuringen-mkb-werkgevers-huisartsenpraktijk-samenwerkingen.jpg": "/images/blog/b2b-keuringen-mkb-werkgevers-huisartsenpraktijk-samenwerkingen-2.jpg",
    "/images/blog/beeldbellen-inrichten-huisartsenpraktijk.jpg": "/images/blog/beeldbellen-inrichten-huisartsenpraktijk-2.jpg",
    "/images/blog/bereikbaarheid-huisartsenpraktijk-verbeteren.jpg": "/images/blog/bereikbaarheid-huisartsenpraktijk-verbeteren-2.jpg",
    "/images/blog/chatbot-functies-huisartsenpraktijk.jpg": "/images/blog/chatbot-functies-huisartsenpraktijk-2.jpg",
    "/images/blog/chatbot-routering-uitslagvragen-assistente-huisartsenpraktijk.jpg": "/images/blog/chatbot-routering-uitslagvragen-assistente-huisartsenpraktijk-2.jpg",
    "/images/blog/chatbot-verwijsbrief-vraag-machtiging-huisartsenpraktijk.jpg": "/images/blog/chatbot-verwijsbrief-vraag-machtiging-huisartsenpraktijk-2.jpg",
    "/images/blog/chatgpt-nieuwe-huisarts.jpg": "/images/blog/chatgpt-nieuwe-huisarts-2.jpg",
    "/images/blog/crm-implementatie-huisartsenpraktijk.jpg": "/images/blog/crm-implementatie-huisartsenpraktijk-2.jpg",
    "/images/blog/cross-sell-ketenzorg-huisartsenpraktijk.jpg": "/images/blog/cross-sell-ketenzorg-huisartsenpraktijk-2.jpg",
    "/images/blog/digitaal-postvak-huisartsenpraktijk-overdracht-assistente.jpg": "/images/blog/digitaal-postvak-huisartsenpraktijk-overdracht-assistente-2.jpg",
    "/images/blog/digitale-doktersassistent-wat-het-wel-en-niet-doet.jpg": "/images/blog/digitale-doktersassistent-wat-het-wel-en-niet-doet-2.jpg",
    "/images/blog/digitale-triage-huisarts-4-modellen-2026.jpg": "/images/blog/digitale-triage-huisarts-4-modellen-2026-2.jpg",
    "/images/blog/digitale-triage-huisarts-wachttijden.jpg": "/images/blog/digitale-triage-huisarts-wachttijden-2.jpg",
    "/images/blog/digitale-triage-huisartsenpraktijk-werking.jpg": "/images/blog/digitale-triage-huisartsenpraktijk-werking-2.jpg",
    "/images/blog/digitale-wachtlijst-huisartsenpraktijk-nieuwe-aanmeldingen.jpg": "/images/blog/digitale-wachtlijst-huisartsenpraktijk-nieuwe-aanmeldingen-2.jpg",
    "/images/blog/e-consult-inrichten-huisartsenpraktijk.jpg": "/images/blog/e-consult-inrichten-huisartsenpraktijk-2.jpg",
    "/images/blog/e-health-stack-luscii-quli-mijnquarant-vergeleken.jpg": "/images/blog/e-health-stack-luscii-quli-mijnquarant-vergeleken-2.jpg",
    "/images/blog/eigen-risico-uitleggen-patienten-huisarts.jpg": "/images/blog/eigen-risico-uitleggen-patienten-huisarts-2.jpg",
    "/images/blog/faq-pagina-huisartsenpraktijk-welke-vragen-erop.jpg": "/images/blog/faq-pagina-huisartsenpraktijk-welke-vragen-erop-2.jpg",
    "/images/blog/google-bedrijfsprofiel-huisarts-nieuwe-patienten.jpg": "/images/blog/google-bedrijfsprofiel-huisarts-nieuwe-patienten-2.jpg",
    "/images/blog/google-posts-contentkalender-huisartsenpraktijk.jpg": "/images/blog/google-posts-contentkalender-huisartsenpraktijk-2.jpg",
    "/images/blog/google-qa-sectie-huisartsenpraktijk.jpg": "/images/blog/google-qa-sectie-huisartsenpraktijk-2.jpg",
    "/images/blog/griepvaccinatie-campagne-huisartsenpraktijk-6-weken-protocol.jpg": "/images/blog/griepvaccinatie-campagne-huisartsenpraktijk-6-weken-protocol-2.jpg",
    "/images/blog/herhaalrecept-aanvragen-zonder-telefoontjes-huisartsenpraktijk.jpg": "/images/blog/herhaalrecept-aanvragen-zonder-telefoontjes-huisartsenpraktijk-2.jpg",
    "/images/blog/his-migratie-draaiboek-huisartsenpraktijk.jpg": "/images/blog/his-migratie-draaiboek-huisartsenpraktijk-2.jpg",
    "/images/blog/huisarts-online-vindbaar-nieuwe-patienten.jpg": "/images/blog/huisarts-online-vindbaar-nieuwe-patienten-2.jpg",
    "/images/blog/huisarts-vindbaar-chatgpt-ai-search.jpg": "/images/blog/huisarts-vindbaar-chatgpt-ai-search-2.jpg",
    "/images/blog/huisarts-vindbaarheid-online.jpg": "/images/blog/huisarts-vindbaarheid-online-2.jpg",
    "/images/blog/huisartsenpraktijk-automatiseren.jpg": "/images/blog/huisartsenpraktijk-automatiseren-2.jpg",
    "/images/blog/huisartsenpraktijk-benchmarken-6-datapunten.jpg": "/images/blog/huisartsenpraktijk-benchmarken-6-datapunten-2.jpg",
    "/images/blog/huisartsenpraktijk-maandagochtend-telefoonpiek-oplossen.jpg": "/images/blog/huisartsenpraktijk-maandagochtend-telefoonpiek-oplossen-2.jpg",
    "/images/blog/huisartsenpraktijk-no-shows-herinnering-flow-drie-kanalen.jpg": "/images/blog/huisartsenpraktijk-no-shows-herinnering-flow-drie-kanalen-2.jpg",
    "/images/blog/huisartsenpraktijk-vindbaar-google-lokale-seo.jpg": "/images/blog/huisartsenpraktijk-vindbaar-google-lokale-seo-2.jpg",
    "/images/blog/hypertensie-thuismeten-huisarts-protocol-his-flow.jpg": "/images/blog/hypertensie-thuismeten-huisarts-protocol-his-flow-2.jpg",
    "/images/blog/instagram-contentkalender-huisartsenpraktijk.jpg": "/images/blog/instagram-contentkalender-huisartsenpraktijk-2.jpg",
    "/images/blog/instagram-reels-huisartsenpraktijk-avg-veilige-formats.jpg": "/images/blog/instagram-reels-huisartsenpraktijk-avg-veilige-formats-2.jpg",
    "/images/blog/keuzemenu-telefoon-praktijk-patienten-niet-wegjagen.jpg": "/images/blog/keuzemenu-telefoon-praktijk-patienten-niet-wegjagen-2.jpg",
    "/images/blog/klanttevredenheid-huisarts.jpg": "/images/blog/klanttevredenheid-huisarts-2.jpg",
    "/images/blog/klanttevredenheid-huisartsenpraktijk-verbeteren.jpg": "/images/blog/klanttevredenheid-huisartsenpraktijk-verbeteren-2.jpg",
    "/images/blog/kraamzorg-overdracht-huisartsenpraktijk-traject.jpg": "/images/blog/kraamzorg-overdracht-huisartsenpraktijk-traject-2.jpg",
    "/images/blog/live-chat-of-ai-chatbot-huisartsenpraktijk.jpg": "/images/blog/live-chat-of-ai-chatbot-huisartsenpraktijk-2.jpg",
    "/images/blog/lokale-vindbaarheid-huisarts-google-maps.jpg": "/images/blog/lokale-vindbaarheid-huisarts-google-maps-2.jpg",
    "/images/blog/meertalige-ai-telefonist-huisartsenpraktijk.jpg": "/images/blog/meertalige-ai-telefonist-huisartsenpraktijk-2.jpg",
    "/images/blog/multi-locatie-crm-huisartsenpraktijk-patientenbestand.jpg": "/images/blog/multi-locatie-crm-huisartsenpraktijk-patientenbestand-2.jpg",
    "/images/blog/nazorg-na-consult-huisartsenpraktijk-patientvertrouwen.jpg": "/images/blog/nazorg-na-consult-huisartsenpraktijk-patientvertrouwen-2.jpg",
    "/images/blog/nen-7510-avg-vertrouwen-praktijkwebsite.jpg": "/images/blog/nen-7510-avg-vertrouwen-praktijkwebsite-2.jpg",
    "/images/blog/nhg-richtlijnen-tonen-huisartsen-website-trust.jpg": "/images/blog/nhg-richtlijnen-tonen-huisartsen-website-trust-2.jpg",
    "/images/blog/nieuwe-patienten-werven-huisarts-online.jpg": "/images/blog/nieuwe-patienten-werven-huisarts-online-2.jpg",
    "/images/blog/no-show-protocol-huisartsenpraktijk-3-modellen.jpg": "/images/blog/no-show-protocol-huisartsenpraktijk-3-modellen-2.jpg",
    "/images/blog/no-shows-huisarts-verlagen-strategie.jpg": "/images/blog/no-shows-huisarts-verlagen-strategie-2.jpg",
    "/images/blog/no-shows-huisartsenpraktijk-minder-gemist.jpg": "/images/blog/no-shows-huisartsenpraktijk-minder-gemist-2.jpg",
    "/images/blog/no-shows-huisartsenpraktijk-verminderen-ai.jpg": "/images/blog/no-shows-huisartsenpraktijk-verminderen-ai-2.jpg",
    "/images/blog/no-shows-huisartsenpraktijk-voorkomen.jpg": "/images/blog/no-shows-huisartsenpraktijk-voorkomen-2.jpg",
    "/images/blog/online-afspraken-maken-huisartsenpraktijk.jpg": "/images/blog/online-afspraken-maken-huisartsenpraktijk-2.jpg",
    "/images/blog/online-vindbaarheid-huisartsenpraktijk.jpg": "/images/blog/online-vindbaarheid-huisartsenpraktijk-2.jpg",
    "/images/blog/overbooking-huisartsenpraktijk-slim-plannen.jpg": "/images/blog/overbooking-huisartsenpraktijk-slim-plannen-2.jpg",
    "/images/blog/pagina-per-praktijkdienst-huisartsenpraktijk.jpg": "/images/blog/pagina-per-praktijkdienst-huisartsenpraktijk-2.jpg",
    "/images/blog/patient-aanmelding-huisarts-opvolging.jpg": "/images/blog/patient-aanmelding-huisarts-opvolging-2.jpg",
    "/images/blog/patient-intake-online-huisarts.jpg": "/images/blog/patient-intake-online-huisarts-2.jpg",
    "/images/blog/patientbeoordelingen-huisarts-automatiseren.jpg": "/images/blog/patientbeoordelingen-huisarts-automatiseren-2.jpg",
    "/images/blog/patientenportaal-kiezen-huisartsenpraktijk.jpg": "/images/blog/patientenportaal-kiezen-huisartsenpraktijk-2.jpg",
    "/images/blog/patientenstop-huisartsenpraktijk-communiceren.jpg": "/images/blog/patientenstop-huisartsenpraktijk-communiceren-2.jpg",
    "/images/blog/patientreviews-privacy-huisarts-ethisch-verzamelen.jpg": "/images/blog/patientreviews-privacy-huisarts-ethisch-verzamelen-2.jpg",
    "/images/blog/poh-ggz-aannemen-huisartsenpraktijk-2026.jpg": "/images/blog/poh-ggz-aannemen-huisartsenpraktijk-2026-2.jpg",
    "/images/blog/post-uitslagen-digitaal-verwerken-huisartsenpraktijk.jpg": "/images/blog/post-uitslagen-digitaal-verwerken-huisartsenpraktijk-2.jpg",
    "/images/blog/postvak-trieren-huisartsenpraktijk-uitslagen-post.jpg": "/images/blog/postvak-trieren-huisartsenpraktijk-uitslagen-post-2.jpg",
    "/images/blog/praktijkinformatie-up-to-date-huisarts-nap.jpg": "/images/blog/praktijkinformatie-up-to-date-huisarts-nap-2.jpg",
    "/images/blog/praktijkmanager-huisartsenpraktijk-rol-salaris-taken.jpg": "/images/blog/praktijkmanager-huisartsenpraktijk-rol-salaris-taken-2.jpg",
    "/images/blog/praktijkmanager-huisartsenpraktijk-taken-weekritme.jpg": "/images/blog/praktijkmanager-huisartsenpraktijk-taken-weekritme-2.jpg",
    "/images/blog/praktijkoverdracht-huisarts-overdrachtsklaar-maken.jpg": "/images/blog/praktijkoverdracht-huisarts-overdrachtsklaar-maken-2.jpg",
    "/images/blog/preventieve-ketenzorg-recall-huisartspraktijk-risicopatienten-kwartaal.jpg": "/images/blog/preventieve-ketenzorg-recall-huisartspraktijk-risicopatienten-kwartaal-2.jpg",
    "/images/blog/review-hardware-huisartsenpraktijk-nfc-qr-poster.jpg": "/images/blog/review-hardware-huisartsenpraktijk-nfc-qr-poster-2.jpg",
    "/images/blog/review-timing-huisartsenpraktijk-welk-moment-kan-wel.jpg": "/images/blog/review-timing-huisartsenpraktijk-welk-moment-kan-wel-2.jpg",
    "/images/blog/reviews-automatiseren-huisartsenpraktijk.jpg": "/images/blog/reviews-automatiseren-huisartsenpraktijk-2.jpg",
    "/images/blog/samenwerken-als-huisarts-ketenzorg.png": "/images/blog/samenwerken-als-huisarts-ketenzorg-2.png",
    "/images/blog/slaapproblemen-traject-huisartsenpraktijk.jpg": "/images/blog/slaapproblemen-traject-huisartsenpraktijk-2.jpg",
    "/images/blog/social-media-beleid-zorgpersoneel-huisartsenpraktijk.jpg": "/images/blog/social-media-beleid-zorgpersoneel-huisartsenpraktijk-2.jpg",
    "/images/blog/software-huisartsenpraktijk-his-triage-ai-overzicht.jpg": "/images/blog/software-huisartsenpraktijk-his-triage-ai-overzicht-2.jpg",
    "/images/blog/spoed-info-banner-huisartsenpraktijk-website.jpg": "/images/blog/spoed-info-banner-huisartsenpraktijk-website-2.jpg",
    "/images/blog/spoed-triage-telefoon-huisartsenpraktijk.jpg": "/images/blog/spoed-triage-telefoon-huisartsenpraktijk-2.jpg",
    "/images/blog/telefonische-bereikbaarheid-huisarts-nieuwe-patienten.jpg": "/images/blog/telefonische-bereikbaarheid-huisarts-nieuwe-patienten-2.jpg",
    "/images/blog/telefoon-druk-huisartsenpraktijk-verlagen.jpg": "/images/blog/telefoon-druk-huisartsenpraktijk-verlagen-2.jpg",
    "/images/blog/telemonitoring-platforms-huisarts-luscii-quli-mijnquarant.jpg": "/images/blog/telemonitoring-platforms-huisarts-luscii-quli-mijnquarant-2.jpg",
    "/images/blog/terugbelverzoeken-huisarts-bundelen-belronde.jpg": "/images/blog/terugbelverzoeken-huisarts-bundelen-belronde-2.jpg",
    "/images/blog/toegankelijkheid-website-ouderen-huisartsenpraktijk.jpg": "/images/blog/toegankelijkheid-website-ouderen-huisartsenpraktijk-2.jpg",
    "/images/blog/vaccinatie-uitnodiging-huisartsenpraktijk-kanalen.jpg": "/images/blog/vaccinatie-uitnodiging-huisartsenpraktijk-kanalen-2.jpg",
    "/images/blog/vakantie-bereikbaarheid-praktijk-regelen.jpg": "/images/blog/vakantie-bereikbaarheid-praktijk-regelen-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-huisartsenpraktijk.jpg": "/images/blog/voice-ai-vs-voicemail-huisartsenpraktijk-2.jpg",
    "/images/blog/voip-telefonie-huisartsenpraktijk-kiezen.jpg": "/images/blog/voip-telefonie-huisartsenpraktijk-kiezen-2.jpg",
    "/images/blog/waarnemer-huisarts-inwerken-draaiboek.jpg": "/images/blog/waarnemer-huisarts-inwerken-draaiboek-2.jpg",
    "/images/blog/wachtkamerscherm-koppelen-afsprakenagenda-huisarts.jpg": "/images/blog/wachtkamerscherm-koppelen-afsprakenagenda-huisarts-2.jpg",
    "/images/blog/wat-patienten-googlen-voordat-ze-praktijk-bellen.jpg": "/images/blog/wat-patienten-googlen-voordat-ze-praktijk-bellen-2.jpg",
    "/images/blog/whatsapp-chatbot-huisartsenpraktijk-avondaanvragen.jpg": "/images/blog/whatsapp-chatbot-huisartsenpraktijk-avondaanvragen-2.jpg",
    "/images/blog/whatsapp-flow-huisartsenpraktijk-vraag-tot-review.jpg": "/images/blog/whatsapp-flow-huisartsenpraktijk-vraag-tot-review-2.jpg",
    "/images/blog/zorgkaartnederland-reactie-beoordeling-huisartsenpraktijk.jpg": "/images/blog/zorgkaartnederland-reactie-beoordeling-huisartsenpraktijk-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
