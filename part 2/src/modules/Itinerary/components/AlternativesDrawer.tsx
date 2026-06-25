/**
 * AlternativesDrawer.tsx
 *
 * Generic inline-expand component that shows curated alternatives for any
 * itinerary slot type (restaurant, activity, stay, etc.).
 *
 * Dummy data is embedded until a real backend endpoint is available.
 */
import { useState, useMemo, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeftRight, Check, Star, X, Sparkles, Loader2 } from 'lucide-react'
import Typography from '@/components/shared/Typography'
import SafeImage from './SafeImage'

/* ─────────────── Types ─────────────── */

export interface AlternativeOption {
    id: string
    title: string
    imageUrl: string
    rating: number
    priceTier: string // e.g. '$', '$$', '$$$'
    tags: string[] // e.g. ['Vegetarian-friendly', 'Quick bite']
    type: string // mirrors slot kind
    duration?: string // e.g. '~45 min'
}

interface AlternativesDrawerProps {
    /** Slot kind/type — used to fetch relevant dummy data */
    slotType: string
    /** The current slot title — so we can exclude it from alternatives */
    currentTitle?: string
    /** Called when the user taps "Swap" on an alternative */
    onSwap?: (alternative: AlternativeOption) => void
}

/* ─────────────── Dummy Data ─────────────── */

const DUMMY_ALTERNATIVES: Record<string, AlternativeOption[]> = {
    meal: [
        {
            id: 'alt-m1',
            title: 'Pho Thin Bo Ho',
            imageUrl: 'https://media.rimigo.com/1765760260371_image-g5x4D885dtv5R6gsLOR4xfwmaN8Vne.png',
            rating: 4.6,
            priceTier: '$',
            tags: ['Local favourite', 'Quick bite'],
            type: 'meal',
            duration: '~30 min'
        },
        {
            id: 'alt-m2',
            title: 'Cha Ca Thang Long',
            imageUrl: 'https://media.rimigo.com/1765760238217_image-ct6TpZ91pix5oetpcsAiRNdWwloxva.png',
            rating: 4.4,
            priceTier: '$$',
            tags: ['Fish speciality', 'Must-try'],
            type: 'meal',
            duration: '~45 min'
        },
        {
            id: 'alt-m3',
            title: 'Bun Bo Nam Bo',
            imageUrl: 'https://media.rimigo.com/1765795179203_image-7QufcMTGFHaF0gEiQwJ2Ki8ZVJekLL.png',
            rating: 4.3,
            priceTier: '$',
            tags: ['Vegetarian-friendly', 'Street food'],
            type: 'meal',
            duration: '~25 min'
        }
    ],
    restaurant: [
        {
            id: 'alt-r1',
            title: 'Le Petit Bistro',
            imageUrl: 'https://media.rimigo.com/1765760280370_image-lajTvnCG0rsoksTEwSYSZaFk9DdR4b.png',
            rating: 4.7,
            priceTier: '$$$',
            tags: ['Fine dining', 'Romantic'],
            type: 'restaurant',
            duration: '~90 min'
        },
        {
            id: 'alt-r2',
            title: 'Café de Flore',
            imageUrl: 'https://media.rimigo.com/1765760260371_image-g5x4D885dtv5R6gsLOR4xfwmaN8Vne.png',
            rating: 4.5,
            priceTier: '$$',
            tags: ['Iconic', 'Great coffee'],
            type: 'restaurant',
            duration: '~60 min'
        },
        {
            id: 'alt-r3',
            title: 'Breizh Café',
            imageUrl: 'https://media.rimigo.com/1765795180519_image-NLrIRa8dkKTGFrmmVD65dRmyISi2De.png',
            rating: 4.4,
            priceTier: '$$',
            tags: ['Crêpes', 'Casual'],
            type: 'restaurant',
            duration: '~40 min'
        }
    ],
    experience: [
        {
            id: 'alt-e1',
            title: 'Vietnam Museum of Fine Arts',
            imageUrl: 'https://media.rimigo.com/1765760238217_image-ct6TpZ91pix5oetpcsAiRNdWwloxva.png',
            rating: 4.5,
            priceTier: '$',
            tags: ['Museum', 'Culture'],
            type: 'experience',
            duration: '~2 hrs'
        },
        {
            id: 'alt-e2',
            title: 'Old Quarter Walking Tour',
            imageUrl: 'https://media.rimigo.com/1765795179901_image-HbCnYirZv0o05ffcBstUMZcPgOwlWQ.png',
            rating: 4.8,
            priceTier: '$$',
            tags: ['Guided tour', 'Top rated'],
            type: 'experience',
            duration: '~3 hrs'
        },
        {
            id: 'alt-e3',
            title: 'Water Puppet Theatre',
            imageUrl: 'https://media.rimigo.com/1765760280370_image-lajTvnCG0rsoksTEwSYSZaFk9DdR4b.png',
            rating: 4.3,
            priceTier: '$',
            tags: ['Unique', 'Family-friendly'],
            type: 'experience',
            duration: '~1 hr'
        }
    ],
    place: [
        {
            id: 'alt-p1',
            title: 'West Lake Promenade',
            imageUrl: 'https://media.rimigo.com/1765795179203_image-7QufcMTGFHaF0gEiQwJ2Ki8ZVJekLL.png',
            rating: 4.4,
            priceTier: 'Free',
            tags: ['Scenic', 'Relaxing'],
            type: 'place',
            duration: '~1 hr'
        },
        {
            id: 'alt-p2',
            title: 'Temple of Literature',
            imageUrl: 'https://media.rimigo.com/1765760238217_image-ct6TpZ91pix5oetpcsAiRNdWwloxva.png',
            rating: 4.6,
            priceTier: '$',
            tags: ['Historic', 'Must-see'],
            type: 'place',
            duration: '~1.5 hrs'
        },
        {
            id: 'alt-p3',
            title: 'Tran Quoc Pagoda',
            imageUrl: 'https://media.rimigo.com/1765795179901_image-HbCnYirZv0o05ffcBstUMZcPgOwlWQ.png',
            rating: 4.5,
            priceTier: 'Free',
            tags: ['Peaceful', 'Photo spot'],
            type: 'place',
            duration: '~45 min'
        }
    ],
    visit: [
        {
            id: 'alt-v1',
            title: 'Botanical Garden',
            imageUrl: 'https://media.rimigo.com/1765795179203_image-7QufcMTGFHaF0gEiQwJ2Ki8ZVJekLL.png',
            rating: 4.2,
            priceTier: '$',
            tags: ['Nature', 'Quiet'],
            type: 'visit',
            duration: '~1 hr'
        },
        {
            id: 'alt-v2',
            title: 'Night Market Exploration',
            imageUrl: 'https://media.rimigo.com/1765795180519_image-NLrIRa8dkKTGFrmmVD65dRmyISi2De.png',
            rating: 4.6,
            priceTier: '$$',
            tags: ['Shopping', 'Evening'],
            type: 'visit',
            duration: '~2 hrs'
        },
        {
            id: 'alt-v3',
            title: 'Ceramic Village Tour',
            imageUrl: 'https://media.rimigo.com/1765760260371_image-g5x4D885dtv5R6gsLOR4xfwmaN8Vne.png',
            rating: 4.1,
            priceTier: '$',
            tags: ['Artisan', 'Off-beat'],
            type: 'visit',
            duration: '~2 hrs'
        }
    ],
    // Fallback for any unrecognised slot type
    default: [
        {
            id: 'alt-d1',
            title: 'Alternative Option A',
            imageUrl: 'https://media.rimigo.com/1765760260371_image-g5x4D885dtv5R6gsLOR4xfwmaN8Vne.png',
            rating: 4.2,
            priceTier: '$$',
            tags: ['Popular'],
            type: 'default',
            duration: '~1 hr'
        },
        {
            id: 'alt-d2',
            title: 'Alternative Option B',
            imageUrl: 'https://media.rimigo.com/1765760238217_image-ct6TpZ91pix5oetpcsAiRNdWwloxva.png',
            rating: 4.0,
            priceTier: '$',
            tags: ['Budget-friendly'],
            type: 'default',
            duration: '~45 min'
        }
    ]
}

/* ─────────────── Helper: resolve alternatives for a slot kind ─────────────── */

function getAlternatives(kind: string): AlternativeOption[] {
    // Normalise: 'restaurant' → 'meal', transport sub-kinds → 'transport', etc.
    const key = kind?.toLowerCase() ?? 'default'
    return DUMMY_ALTERNATIVES[key] ?? DUMMY_ALTERNATIVES['default']!
}

/* ─────────────── Sub-component: individual alternative card ─────────────── */

function AlternativeCard({
    alt,
    onSwap,
    isSwapped
}: {
    alt: AlternativeOption
    onSwap: () => void
    isSwapped: boolean
}) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 rounded-xl bg-white p-2.5 ring-1 ring-grey-4/60 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06)] hover:shadow-[0_4px_14px_-4px_rgba(15,23,42,0.10)] transition-shadow duration-200"
        >
            {/* Thumbnail */}
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                <SafeImage
                    src={alt.imageUrl}
                    alt={alt.title}
                    className="h-full w-full object-cover"
                />
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col gap-1 min-w-0">
                <Typography
                    size="13"
                    weight="semibold"
                    family="manrope"
                    lineHeight="16px"
                    color="grey-0"
                    className="truncate"
                >
                    {alt.title}
                </Typography>

                {/* Rating + Price */}
                <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-0.5">
                        <Star size={11} className="text-amber-400" fill="currentColor" />
                        <Typography size="11" weight="medium" family="manrope" color="grey-1">
                            {alt.rating}
                        </Typography>
                    </span>
                    <span className="inline-flex items-center rounded-md bg-emerald-50 px-1.5 py-0.5">
                        <Typography size="10" weight="semibold" family="manrope" color="#059669">
                            {alt.priceTier}
                        </Typography>
                    </span>
                    {alt.duration && (
                        <Typography size="10" weight="medium" family="manrope" color="grey-1">
                            {alt.duration}
                        </Typography>
                    )}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                    {alt.tags.map((tag) => (
                        <span
                            key={tag}
                            className="inline-flex items-center rounded-full bg-primary-default-08 px-2 py-[2px]"
                        >
                            <Typography size="10" weight="medium" family="manrope" color="primary-default">
                                {tag}
                            </Typography>
                        </span>
                    ))}
                </div>
            </div>

            {/* Swap button */}
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation()
                    onSwap()
                }}
                disabled={isSwapped}
                className={`shrink-0 flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold font-manrope transition-all duration-200 cursor-pointer ${
                    isSwapped
                        ? 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200'
                        : 'bg-primary-default text-white hover:bg-primary-dark shadow-sm hover:shadow-md active:scale-[0.97]'
                }`}
            >
                {isSwapped ? (
                    <>
                        <Check size={13} />
                        Swapped
                    </>
                ) : (
                    <>
                        <ArrowLeftRight size={13} />
                        Swap
                    </>
                )}
            </button>
        </motion.div>
    )
}

/* ─────────────── Main: AlternativesDrawer ─────────────── */

export const AlternativesDrawer: React.FC<AlternativesDrawerProps> = ({
    slotType,
    currentTitle,
    onSwap
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const [swappedId, setSwappedId] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const drawerRef = useRef<HTMLDivElement>(null)

    const alternatives = useMemo(() => getAlternatives(slotType), [slotType])
    const count = alternatives.length

    // Simulate a tiny loading delay when opening
    useEffect(() => {
        if (isOpen) {
            setIsLoading(true)
            const t = setTimeout(() => setIsLoading(false), 400)
            return () => clearTimeout(t)
        }
    }, [isOpen])

    // Close drawer on outside click
    useEffect(() => {
        if (!isOpen) return
        const handler = (e: MouseEvent) => {
            if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [isOpen])

    if (count === 0) return null

    const handleSwap = (alt: AlternativeOption) => {
        setSwappedId(alt.id)
        onSwap?.(alt)
        // Auto-close after a short delay so the user sees the confirmation
        setTimeout(() => {
            setIsOpen(false)
            // Reset swapped state after close animation
            setTimeout(() => setSwappedId(null), 300)
        }, 800)
    }

    return (
        <div ref={drawerRef} className="relative" onClick={(e) => e.stopPropagation()}>
            {/* ─── Trigger Button ─── */}
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation()
                    e.preventDefault()
                    setIsOpen((v) => !v)
                }}
                className={`
                    group/alt-btn
                    inline-flex items-center gap-1.5
                    rounded-full px-2.5 py-1
                    text-[11px] font-semibold font-manrope
                    transition-all duration-200 cursor-pointer
                    ${
                        isOpen
                            ? 'bg-primary-default text-white shadow-md'
                            : 'bg-primary-default-08 text-primary-default hover:bg-primary-default hover:text-white hover:shadow-md'
                    }
                `}
            >
                <Sparkles
                    size={12}
                    className={`transition-transform duration-300 ${isOpen ? 'rotate-12' : 'group-hover/alt-btn:rotate-12'}`}
                />
                {count} alternative{count !== 1 ? 's' : ''}
                {isOpen && <X size={11} className="ml-0.5" />}
            </button>

            {/* ─── Drawer ─── */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden rounded-2xl bg-[#F9FAFB] ring-1 ring-grey-4/40 shadow-[0_8px_30px_-8px_rgba(15,23,42,0.10)]"
                    >
                        <div className="p-3">
                            {/* Header */}
                            <div className="flex items-center gap-2 mb-2.5">
                                <div className="flex items-center justify-center w-5 h-5 rounded-md bg-primary-default-08">
                                    <Sparkles size={12} className="text-primary-default" />
                                </div>
                                <Typography
                                    size="12"
                                    weight="semibold"
                                    family="manrope"
                                    color="grey-0"
                                    className="leading-tight"
                                >
                                    Suggested Alternatives
                                </Typography>
                            </div>

                            {/* Loading skeleton */}
                            {isLoading ? (
                                <div className="flex flex-col gap-2">
                                    {[1, 2, 3].map((i) => (
                                        <div
                                            key={i}
                                            className="flex items-center gap-3 rounded-xl bg-white p-2.5 ring-1 ring-grey-4/40 animate-pulse"
                                        >
                                            <div className="h-14 w-14 shrink-0 rounded-lg bg-grey-4/60" />
                                            <div className="flex flex-1 flex-col gap-2">
                                                <div className="h-3 w-3/4 rounded bg-grey-4/60" />
                                                <div className="h-2 w-1/2 rounded bg-grey-4/40" />
                                                <div className="h-2 w-1/3 rounded bg-grey-4/30" />
                                            </div>
                                            <div className="h-8 w-16 rounded-lg bg-grey-4/40" />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                /* Alternatives list */
                                <div className="flex flex-col gap-2 max-h-[280px] overflow-y-auto scrollbar-thin scrollbar-thumb-grey-4 scrollbar-track-transparent">
                                    <AnimatePresence>
                                        {alternatives.map((alt, idx) => (
                                            <AlternativeCard
                                                key={alt.id}
                                                alt={alt}
                                                onSwap={() => handleSwap(alt)}
                                                isSwapped={swappedId === alt.id}
                                            />
                                        ))}
                                    </AnimatePresence>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default AlternativesDrawer
