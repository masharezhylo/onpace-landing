import React from 'react';
import {
  Animated,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Apple,
  ArrowRight,
  Battery,
  BadgeCheck,
  Check,
  FlaskConical,
  Flame,
  Signal,
  Sparkles,
  Star,
  Trophy,
  Waves,
  Wifi,
  X,
  LucideIcon,
} from 'lucide-react-native';
import { PhoneMockup } from '@/components/PhoneMockup';
import { useFloat } from '@/hooks/useFloat';
import { colors as brand } from '@/theme/colors';

/* ─── Local palette + fonts for this screen ─────────────────────────── */

/**
 * Landing palette = real Onpace brand colors (navy / blue / aqua).
 * "coral" / "ink" naming kept for diff continuity but values now point at brand.
 */
const C = {
  bg: brand.bg,              // #F5F8FF cool light
  bg2: '#ECF2FF',            // slightly deeper section bg
  bgWarm: '#E0EAFF',
  bgCard: brand.white,
  ink: brand.navy,           // #0B1B3A — primary text / dark fills
  inkSoft: brand.textMuted,  // #5B6B8C
  inkMuted: brand.textMuted,
  inkFaint: brand.textSubtle,
  coral: brand.blue,         // #1E5BFF — primary accent (was coral)
  coralDark: '#0E3FBF',
  coralLight: '#C4D4FF',
  coralBg: '#E0EAFF',
  aqua: brand.aqua,          // #3DD9D6 — secondary accent
  aquaBg: '#E0F7F5',
  line: brand.border,        // #E3E9F5
  lineSoft: '#EEF2FA',
};

// Web build: use the real Google-loaded CSS families (see index.html).
const displayBold: TextStyle = { fontFamily: 'Inter Tight', fontWeight: '700' };
const displayExtra: TextStyle = { fontFamily: 'Inter Tight', fontWeight: '800' };
const bodyMed: TextStyle = { fontFamily: 'Inter Tight', fontWeight: '500' };
const serifItalic: TextStyle = {
  fontFamily: 'Instrument Serif',
  fontStyle: 'italic',
  fontWeight: '400',
};

const WIDE = 1024;
const MID = 720;

/* fluid(min, max) — picks a size based on viewport width between MID and WIDE */
const fluid = (width: number, min: number, max: number, lo = MID, hi = WIDE): number => {
  if (width <= lo) return min;
  if (width >= hi) return max;
  const t = (width - lo) / (hi - lo);
  return min + (max - min) * t;
};

/* ─── Screen ───────────────────────────────────────────────────────── */

// TODO: point this at the real App Store listing when live.
const APP_STORE_URL = 'https://apps.apple.com/app/onpace';
const goToApp = () => {
  if (typeof window !== 'undefined') window.open(APP_STORE_URL, '_blank');
};

export default function LandingScreen() {
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.bg }}>
      <TopNav onCta={goToApp} wide={wide} />
      <Hero onCta={goToApp} wide={wide} width={width} />
      <Section1 wide={wide} width={width} />
      <Section2 wide={wide} width={width} />
      <Section3 wide={wide} width={width} />
      <Swimmers wide={wide} width={width} />
      <Reviews wide={wide} width={width} />
      <Cta width={width} onCta={goToApp} />
      <Footer />
    </ScrollView>
  );
}

/* ─── Logo ─────────────────────────────────────────────────────────── */

const Logo: React.FC<{ size?: number; textSize?: number }> = ({ size = 30, textSize = 22 }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
    <View style={[styles.logoMark, { width: size, height: size, borderRadius: size / 2 }]}>
      <Waves size={size * 0.55} color="#FFFFFF" />
    </View>
    <Text style={[styles.logoText, displayExtra, { fontSize: textSize }]}>Onpace</Text>
  </View>
);

/* ─── App Store download button ────────────────────────────────────── */

const AppStoreButton: React.FC<{ onPress?: () => void; light?: boolean }> = ({ onPress, light }) => (
  <Pressable onPress={onPress} style={[styles.appStoreBtn, light && styles.appStoreBtnLight]}>
    <Apple size={26} color={light ? brand.navy : '#fff'} fill={light ? brand.navy : '#fff'} />
    <View>
      <Text style={[styles.appStoreSmall, { color: light ? brand.textMuted : 'rgba(255,255,255,0.7)' }]}>
        Download on the
      </Text>
      <Text style={[styles.appStoreBig, displayBold, { color: light ? brand.navy : '#fff' }]}>App Store</Text>
    </View>
  </Pressable>
);

/* ─── Top nav ──────────────────────────────────────────────────────── */

const TopNav: React.FC<{ onCta: () => void; wide: boolean }> = ({ onCta, wide }) => (
  <View style={[styles.nav, glassStyle]}>
    <View style={styles.navInner}>
      <Logo />
      {wide ? (
        <View style={{ flexDirection: 'row', gap: 36 }}>
          {['How it works', 'Features', 'For swimmers', 'Reviews'].map((l) => (
            <Text key={l} style={[styles.navLink, bodyMed]}>{l}</Text>
          ))}
        </View>
      ) : null}
      <Pressable onPress={onCta} style={styles.navCta}>
        <Text style={[styles.navCtaText, displayBold]}>Get the App</Text>
      </Pressable>
    </View>
  </View>
);

const glassStyle: ViewStyle = Platform.select({
  web: {
    backdropFilter: 'blur(20px) saturate(160%)',
    WebkitBackdropFilter: 'blur(20px) saturate(160%)',
    position: 'sticky' as 'absolute',
    top: 0,
    zIndex: 50,
  } as unknown as ViewStyle,
  default: {},
}) as ViewStyle;

/* ─── Hero ─────────────────────────────────────────────────────────── */

const Hero: React.FC<{ onCta: () => void; wide: boolean; width: number }> = ({ onCta, wide, width }) => {
  const h1Size = fluid(width, 44, 76);
  return (
    <View style={styles.heroOuter}>
      {/* Layered radial glow behind phone — 4 concentric circles fake a soft blur */}
      <View pointerEvents="none" style={styles.heroGlowWrap}>
        <View style={styles.heroGlow1} />
        <View style={styles.heroGlow2} />
        <View style={styles.heroGlow3} />
        <View style={styles.heroGlow4} />
      </View>
      <View style={[styles.wrap, { flexDirection: wide ? 'row' : 'column', alignItems: 'center', gap: wide ? 40 : 32 }]}>
        {/* LEFT: text */}
        <View style={{ flex: wide ? 1.05 : undefined, width: wide ? undefined : '100%' }}>
          <Text style={[styles.h1, displayExtra, { fontSize: h1Size, lineHeight: h1Size * 1.0 }]}>
            A certified coach.{'\n'}
            <Text style={[styles.h1, serifItalic, { color: C.coral, fontSize: h1Size, lineHeight: h1Size * 1.0 }]}>Real</Text> swim science.
          </Text>
          <Text style={[styles.lead, { maxWidth: 470 }]}>
            Onpace pairs you with a certified swim coach and a training system built on sports science — not guesswork.
            Get a structured program, track real progress, and train with a community that celebrates your wins.
          </Text>
          <View style={styles.heroCtaRow}>
            <AppStoreButton onPress={onCta} />
            <Pressable style={[styles.btn, styles.btnGhost]}>
              <Text style={[styles.btnText, displayBold, { color: C.ink }]}>How it works</Text>
            </Pressable>
          </View>
          <View style={styles.socialProof}>
            <View style={{ flexDirection: 'row', gap: 2 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={14} color={C.coral} fill={C.coral} />
              ))}
            </View>
            <Text style={styles.socialProofText}>
              <Text style={[{ color: C.ink }, displayBold]}>5.0 average rating</Text> from early swimmers
            </Text>
          </View>
        </View>

        {/* CENTER: phone with floating cards */}
        <View style={{ flex: wide ? 1 : undefined, width: wide ? undefined : '100%', alignItems: 'center', justifyContent: 'center', minHeight: 600, position: 'relative' }}>
          <FloatCard delay={0} pos={{ top: '6%', left: wide ? '-6%' : '4%' }}>
            <BadgeIcon tint="coral"><BadgeCheck size={16} color={C.coral} /></BadgeIcon>
            <BadgeText title="Coach Maya" sub="Certified coach" />
          </FloatCard>
          <FloatCard delay={700} pos={{ top: '12%', right: wide ? '-10%' : '4%' }}>
            <BadgeIcon tint="aqua"><FlaskConical size={16} color={C.aqua} /></BadgeIcon>
            <BadgeText title="Science-based" sub="Every set" />
          </FloatCard>
          <FloatCard delay={1400} pos={{ bottom: '14%', right: wide ? '-8%' : '4%' }}>
            <BadgeIcon tint="dark"><Trophy size={14} color="#fff" /></BadgeIcon>
            <BadgeText title="New PR" sub="Shared to feed" />
          </FloatCard>

          <PhoneMockup width={280} screenBackground={brand.bg}>
            <PhoneHome />
          </PhoneMockup>
        </View>

        {/* RIGHT: accent */}
        {wide ? (
          <View style={{ flex: 0.8, gap: 28 }}>
            <View>
              <Text style={[styles.accentItalic, serifItalic]}>Built by swimmers.{'\n'}Not tech people.</Text>
              <Text style={styles.accentSmall}>
                Onpace was made by people who actually train. You can tell the second you open the app.
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={{ flexDirection: 'row' }}>
                {[
                  { letter: 'M', g: [C.coral, C.coralDark] },
                  { letter: 'D', g: ['#5BA3B5', '#3D8294'] },
                  { letter: 'J', g: ['#8B6BFF', '#5C4BBE'] },
                  { letter: 'A', g: [C.ink, C.inkSoft] },
                ].map((a, i) => (
                  <LinearGradient
                    key={a.letter}
                    colors={a.g as [string, string]}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                    style={[styles.avBubble, { marginLeft: i === 0 ? 0 : -10, borderColor: C.bg }]}
                  >
                    <Text style={[{ color: '#fff', fontSize: 13 }, displayBold]}>{a.letter}</Text>
                  </LinearGradient>
                ))}
              </View>
              <View>
                <Text style={[{ fontSize: 18, color: C.ink, letterSpacing: -0.3 }, displayBold]}>+200</Text>
                <Text style={[{ fontSize: 12, color: C.inkSoft, marginTop: 2 }, bodyMed]}>early swimmers</Text>
              </View>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
};

/* ─── Phone interiors — REAL Onpace screens (navy/blue/aqua) ───────── */

const PhoneStatusBar: React.FC = () => (
  <View style={styles.phoneStatus}>
    <Text style={[styles.phoneTime, displayBold]}>9:41</Text>
    <View style={{ flexDirection: 'row', gap: 4, alignItems: 'center' }}>
      <Signal size={12} color={brand.text} />
      <Wifi size={12} color={brand.text} />
      <Battery size={16} color={brand.text} />
    </View>
  </View>
);

/* Mirrors HomeScreen.tsx */
const PhoneHome: React.FC = () => (
  <View style={{ flex: 1 }}>
    <PhoneStatusBar />
    <View style={{ paddingHorizontal: 14, paddingTop: 14, gap: 10, flex: 1, paddingBottom: 12 }}>
      <View>
        <Text style={[styles.appCaption, displayBold]}>FRIDAY · MAY 29</Text>
        <Text style={[styles.appH1, displayExtra]}>Hi, Alex</Text>
      </View>

      {/* Plan gradient card */}
      <LinearGradient
        colors={[brand.navy, brand.blue]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.appPlanCard}
      >
        <View style={[styles.appPill, { backgroundColor: 'rgba(255,255,255,0.18)' }]}>
          <Text style={[styles.appPillText, displayBold, { color: '#fff' }]}>ACTIVE PLAN</Text>
        </View>
        <Text style={[{ color: '#fff', fontSize: 14, marginTop: 6 }, displayExtra]}>6-Week Aerobic Build</Text>
        <Text style={[{ color: brand.aquaSoft, fontSize: 10, marginTop: 2 }, bodyMed]}>Goal: endurance · 18 days left</Text>
      </LinearGradient>

      {/* Today's workout */}
      <View style={styles.appCard}>
        <View style={[styles.appPill, { backgroundColor: '#E0EAFF' }]}>
          <Text style={[styles.appPillText, displayBold, { color: brand.blue }]}>TODAY'S WORKOUT</Text>
        </View>
        <Text style={[{ color: brand.text, fontSize: 13, marginTop: 6 }, displayExtra]}>Aerobic Threshold Builder</Text>
        <Text style={[{ color: brand.textMuted, fontSize: 10, marginTop: 1 }, bodyMed]}>Aerobic endurance + stroke length</Text>
        <View style={styles.appStatRow}>
          <PhoneStat label="DIST" value="3,000 y" />
          <PhoneStat label="TIME" value="60 min" />
          <PhoneStat label="EFFORT" value="Moderate" />
        </View>
        <View style={styles.appCtaPrimary}>
          <Text style={[{ color: '#fff', fontSize: 11 }, displayBold]}>Start workout</Text>
        </View>
      </View>

      {/* Metrics row */}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <View style={[styles.appCardSm, { flex: 1 }]}>
          <Text style={[styles.appCardLabel, displayBold]}>MILEAGE</Text>
          <Text style={[{ fontSize: 13, color: brand.text, marginTop: 2 }, displayExtra]}>5.2k y</Text>
          <View style={styles.appProgressTrack}>
            <View style={[styles.appProgressFill, { width: '80%' }]} />
          </View>
        </View>
        <View style={[styles.appCardSm, { flex: 1 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Flame size={10} color={brand.blue} />
            <Text style={[styles.appCardLabel, displayBold]}>STREAK</Text>
          </View>
          <Text style={[{ fontSize: 13, color: brand.blue, marginTop: 2 }, displayExtra]}>4 days</Text>
          <Text style={[{ fontSize: 9, color: brand.textMuted, marginTop: 2 }, bodyMed]}>Keep going</Text>
        </View>
      </View>
    </View>
  </View>
);

/* Mirrors WorkoutDetailScreen.tsx */
const PhoneWorkoutDetail: React.FC = () => (
  <View style={{ flex: 1 }}>
    <PhoneStatusBar />
    <View style={{ paddingHorizontal: 14, paddingTop: 14, gap: 8, flex: 1, paddingBottom: 12 }}>
      <View>
        <Text style={[styles.appCaption, displayBold]}>FRIDAY · MAY 29</Text>
        <Text style={[{ fontSize: 15, color: brand.text }, displayExtra]}>Aerobic Threshold</Text>
      </View>

      <View style={{ flexDirection: 'row', gap: 6 }}>
        <View style={[styles.appPill, { backgroundColor: '#E0EAFF' }]}>
          <Text style={[styles.appPillText, displayBold, { color: brand.blue }]}>COACH ASSIGNED</Text>
        </View>
        <View style={[styles.appPill, { backgroundColor: '#FEF3C7' }]}>
          <Text style={[styles.appPillText, displayBold, { color: '#92400E' }]}>MODERATE</Text>
        </View>
      </View>

      <View style={[styles.appCard, { gap: 4 }]}>
        <Text style={[styles.appCardLabel, displayBold]}>FOCUS</Text>
        <Text style={[{ fontSize: 12, color: brand.text }, displayExtra]}>Aerobic + stroke length</Text>
        <View style={[styles.appStatRow, { marginTop: 6 }]}>
          <PhoneStat label="DIST" value="3000 y" />
          <PhoneStat label="TIME" value="60 min" />
          <PhoneStat label="GEAR" value="Fins" />
        </View>
        <View style={styles.appNoteBlue}>
          <Text style={[styles.appCardLabel, displayBold, { color: brand.blue }]}>COACH NOTE</Text>
          <Text style={[{ fontSize: 9, color: brand.text, marginTop: 2, lineHeight: 13 }, bodyMed]}>Long, quiet strokes. Count strokes per length on the 200s.</Text>
        </View>
      </View>

      <View style={[styles.appCard, { paddingVertical: 8 }]}>
        <Text style={[styles.appCardLabel, displayBold]}>MAIN SET</Text>
        <SetRow n={1} text="5×200 free @ 3:20" dist="1000y" />
        <SetRow n={2} text="8×50 @ 0:55 descend" dist="400y" />
      </View>

      <View style={{ flex: 1 }} />

      <View style={[styles.appCtaPrimary, { backgroundColor: brand.blue }]}>
        <Text style={[{ color: '#fff', fontSize: 11 }, displayBold]}>Mark complete</Text>
      </View>
    </View>
  </View>
);

const SetRow: React.FC<{ n: number; text: string; dist: string }> = ({ n, text, dist }) => (
  <View style={styles.appSetRow}>
    <View style={styles.appSetBadge}>
      <Text style={[{ color: '#fff', fontSize: 9 }, displayBold]}>{n}</Text>
    </View>
    <Text style={[{ flex: 1, fontSize: 10, color: brand.text }, bodyMed]}>{text}</Text>
    <Text style={[{ fontSize: 9, color: brand.textMuted }, displayBold]}>{dist}</Text>
  </View>
);

/* Mirrors PlanScreen.tsx — the science-based weekly program */
const PhonePlan: React.FC = () => (
  <View style={{ flex: 1 }}>
    <PhoneStatusBar />
    <View style={{ paddingHorizontal: 14, paddingTop: 14, gap: 10, flex: 1, paddingBottom: 12 }}>
      <View>
        <Text style={[{ fontSize: 15, color: brand.text }, displayExtra]}>6-Week Aerobic Build</Text>
        <Text style={[{ fontSize: 9, color: brand.textMuted, marginTop: 1 }, bodyMed]}>Goal: 1500m freestyle · Week 3 of 6</Text>
      </View>

      {/* week strip */}
      <View style={{ flexDirection: 'row', gap: 5 }}>
        {[['M', true], ['T', false], ['W', true], ['T', false], ['F', true], ['S', false], ['S', false]].map(([d, on], i) => (
          <View key={i} style={[styles.dayPill, on ? { backgroundColor: brand.blue } : { backgroundColor: brand.card, borderWidth: 1, borderColor: brand.border }]}>
            <Text style={[{ fontSize: 9 }, displayBold, { color: on ? '#fff' : brand.textSubtle }]}>{d as string}</Text>
          </View>
        ))}
      </View>

      <PlanRow phase="MON · Technique" title="Catch + body line" meta="2,400m · drills" tint="aqua" />
      <PlanRow phase="WED · Threshold" title="Race-pace 100s" meta="3,000m · main set" tint="blue" active />
      <PlanRow phase="FRI · Endurance" title="Long aerobic" meta="3,600m · steady" tint="navy" />

      <View style={{ flex: 1 }} />
      <View style={styles.appNoteBlue}>
        <Text style={[styles.appCardLabel, displayBold, { color: brand.blue }]}>BUILT ON SPORTS SCIENCE</Text>
        <Text style={[{ fontSize: 9, color: brand.text, marginTop: 2, lineHeight: 13 }, bodyMed]}>Progressive overload · ~7% weekly volume</Text>
      </View>
    </View>
  </View>
);

const PlanRow: React.FC<{ phase: string; title: string; meta: string; tint: 'aqua' | 'blue' | 'navy'; active?: boolean }> = ({ phase, title, meta, tint, active }) => {
  const stripe = tint === 'aqua' ? brand.aqua : tint === 'navy' ? brand.navy : brand.blue;
  return (
    <View style={[styles.planRow, active && { borderColor: brand.blue, borderWidth: 1.5 }]}>
      <View style={[styles.planStripe, { backgroundColor: stripe }]} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.appCardLabel, displayBold, { color: brand.textSubtle }]}>{phase}</Text>
        <Text style={[{ fontSize: 11, color: brand.text, marginTop: 1 }, displayExtra]}>{title}</Text>
      </View>
      <Text style={[{ fontSize: 9, color: brand.textMuted }, bodyMed]}>{meta}</Text>
    </View>
  );
};

/* Mirrors ProgressScreen.tsx — real progress data */
const PhoneProgress: React.FC = () => {
  const bars = [40, 55, 48, 70, 62, 85];
  const max = Math.max(...bars);
  return (
    <View style={{ flex: 1 }}>
      <PhoneStatusBar />
      <View style={{ paddingHorizontal: 14, paddingTop: 14, gap: 10, flex: 1, paddingBottom: 12 }}>
        <View>
          <Text style={[{ fontSize: 15, color: brand.text }, displayExtra]}>Your progress</Text>
          <Text style={[{ fontSize: 9, color: brand.textMuted, marginTop: 1 }, bodyMed]}>Last 6 weeks</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View style={[styles.appCardSm, { flex: 1 }]}>
            <Text style={[styles.appCardLabel, displayBold]}>THIS MONTH</Text>
            <Text style={[{ fontSize: 14, color: brand.text, marginTop: 2 }, displayExtra]}>48.2k m</Text>
          </View>
          <View style={[styles.appCardSm, { flex: 1 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Trophy size={10} color={brand.aqua} />
              <Text style={[styles.appCardLabel, displayBold]}>NEW PR</Text>
            </View>
            <Text style={[{ fontSize: 14, color: brand.aqua, marginTop: 2 }, displayExtra]}>1:04 / 100</Text>
          </View>
        </View>

        {/* bar chart */}
        <View style={styles.appCard}>
          <Text style={[styles.appCardLabel, displayBold]}>WEEKLY VOLUME</Text>
          <View style={styles.chartRow}>
            {bars.map((b, i) => (
              <View key={i} style={styles.chartCol}>
                <View style={[styles.chartBar, { height: 8 + (b / max) * 46, backgroundColor: i === bars.length - 1 ? brand.blue : '#C9D9FF' }]} />
              </View>
            ))}
          </View>
        </View>

        <View style={{ flex: 1 }} />
        <View style={styles.appNoteAqua}>
          <Text style={[styles.appCardLabel, displayBold, { color: '#0E7C7B' }]}>SHARED TO COMMUNITY</Text>
          <Text style={[{ fontSize: 9, color: brand.text, marginTop: 2 }, bodyMed]}>14 swimmers cheered your PR</Text>
        </View>
      </View>
    </View>
  );
};

const PhoneStat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={{ flex: 1 }}>
    <Text style={[styles.appCardLabel, displayBold]}>{label}</Text>
    <Text style={[{ fontSize: 10, color: brand.text, marginTop: 1, textTransform: 'capitalize' }, displayBold]}>{value}</Text>
  </View>
);

/* ─── Section 1 — your coach ───────────────────────────────────────── */

const Section1: React.FC<{ wide: boolean; width: number }> = ({ wide, width }) => (
  <View style={styles.section}>
    <View style={styles.wrap}>
      <SectionHead
        eyebrow="How it works"
        title={<>Everything you need, <Text style={[serifItalic, { color: C.coral }]}>in one app.</Text></>}
        lead="A certified coach, a program built on sports science, and a community that shows up. No guesswork — just the structure that actually makes you faster."
        width={width}
      />
      <FeatureRow wide={wide}>
        <FeaturePhone>
          <FloatCard delay={0} pos={{ top: '4%', left: '-6%' }}>
            <BadgeIcon tint="coral"><BadgeCheck size={16} color={C.coral} /></BadgeIcon>
            <BadgeText title="Certified coach" sub="Matched to you" />
          </FloatCard>
          <PhoneMockup width={260} screenBackground={brand.bg}>
            <PhoneWorkoutDetail />
          </PhoneMockup>
        </FeaturePhone>
        <FeatureCard
          eyebrow="01 · Your coach"
          title={<>Your own <Text style={[serifItalic, { color: C.coral }]}>certified</Text> swim coach.</>}
          body="Get matched with a certified coach who writes your program, reviews your technique, and answers your questions directly. Plus exclusive materials you won't find anywhere else."
          bullets={[
            'Get your own certified swim coach',
            'Get your technique reviewed and ask questions directly',
            'Access exclusive materials from swim coaches',
          ]}
        />
      </FeatureRow>
    </View>
  </View>
);

/* ─── Section 2 — your program ─────────────────────────────────────── */

const Section2: React.FC<{ wide: boolean; width: number }> = ({ wide, width }) => (
  <View style={[styles.section, { backgroundColor: C.bg2 }]}>
    <View style={styles.wrap}>
      <FeatureRow wide={wide} reverse>
        <FeaturePhone>
          <FloatCard delay={500} pos={{ top: '10%', right: '-10%' }}>
            <BadgeIcon tint="aqua"><FlaskConical size={16} color={C.aqua} /></BadgeIcon>
            <BadgeText title="Sports science" sub="Not guesswork" />
          </FloatCard>
          <PhoneMockup width={260} screenBackground={brand.bg}>
            <PhonePlan />
          </PhoneMockup>
        </FeaturePhone>
        <FeatureCard
          dark
          eyebrow="02 · Your program"
          title={<>A program built on <Text style={[serifItalic, { color: C.aqua }]}>science,</Text> not vibes.</>}
          body="Every set has a reason. Your structured program is built on sports science and progresses week over week — whether you're chasing a personal best at a specific event or learning to swim from scratch."
          bullets={[
            'Get a swim program based on science, not vibes',
            'Prepare for any event, or learn to swim from zero',
            'Stay on track with structure and accountability',
          ]}
        />
      </FeatureRow>
      <View style={{ height: 0 }}>{width && null}</View>
    </View>
  </View>
);

/* ─── Section 3 — your progress + community ────────────────────────── */

const Section3: React.FC<{ wide: boolean; width: number }> = ({ wide, width }) => (
  <View style={styles.section}>
    <View style={styles.wrap}>
      <FeatureRow wide={wide}>
        <FeaturePhone>
          <FloatCard delay={1000} pos={{ bottom: '12%', left: '-8%' }}>
            <BadgeIcon tint="coral"><Trophy size={15} color={C.coral} /></BadgeIcon>
            <BadgeText title="New PR" sub="Shared to feed" />
          </FloatCard>
          <PhoneMockup width={260} screenBackground={brand.bg}>
            <PhoneProgress />
          </PhoneMockup>
        </FeaturePhone>
        <FeatureCard
          coral
          eyebrow="03 · Your progress"
          title={<>See every gain. <Text style={[serifItalic, { color: '#fff' }]}>Share every win.</Text></>}
          body="Track your training with real data, not a vague feeling. Then train alongside a community of swimmers who celebrate the milestones with you."
          bullets={[
            'Track your progress with real data',
            'Connect with a community of swimmers',
            'Celebrate and share your achievements',
          ]}
        />
      </FeatureRow>
      <View style={{ height: 0 }}>{width && null}</View>
    </View>
  </View>
);

/* ─── Why it works — comparison ────────────────────────────────────── */

const ALONE = [
  'Guess at the workout, or repeat the same one',
  'No structure — motivation runs out by week three',
  'No one ever reviews your technique',
  'Plateau, and never quite know why',
  'Train alone, celebrate alone',
];

const ONPACE = [
  'Your own certified swim coach',
  'A structured program built on sports science',
  'Technique reviewed; questions answered directly',
  'Real data that tracks every gain',
  'A community that celebrates your wins',
];

const Swimmers: React.FC<{ wide: boolean; width: number }> = ({ wide, width }) => {
  return (
    <View style={[styles.section, { backgroundColor: C.bg2 }]}>
      <View pointerEvents="none" style={styles.swimGlow} />
      <View style={styles.wrap}>
        <SectionHead
          eyebrow="Why it works"
          title={<>Same pool. <Text style={[serifItalic, { color: C.coral }]}>Completely different</Text> training.</>}
          lead="Most swimmers train on willpower and guesswork. Onpace gives you the thing that actually moves the needle — a coach who knows you, and a plan that bends when life does."
          width={width}
        />

        <View style={[styles.cmpWrap, { flexDirection: wide ? 'row' : 'column' }]}>
          {/* On your own */}
          <View style={[styles.cmpCol, styles.cmpAlone]}>
            <Text style={[styles.cmpLabel, displayBold, { color: C.inkMuted }]}>ON YOUR OWN</Text>
            <Text style={[styles.cmpHead, displayExtra, { color: C.ink }]}>Training alone</Text>
            <View style={{ gap: 16, marginTop: 8 }}>
              {ALONE.map((t) => (
                <View key={t} style={styles.cmpRow}>
                  <View style={styles.cmpX}>
                    <X size={12} color={C.inkMuted} strokeWidth={3} />
                  </View>
                  <Text style={[styles.cmpText, bodyMed, { color: C.inkSoft }]}>{t}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* On Onpace */}
          <LinearGradient
            colors={[brand.navy, brand.blue]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={[styles.cmpCol, styles.cmpOnpace]}
          >
            <View style={styles.cmpBadge}>
              <Waves size={12} color={brand.navy} />
              <Text style={[styles.cmpBadgeText, displayBold]}>ON ONPACE</Text>
            </View>
            <Text style={[styles.cmpHead, displayExtra, { color: '#fff', marginTop: 14 }]}>Training with a coach</Text>
            <View style={{ gap: 16, marginTop: 8 }}>
              {ONPACE.map((t) => (
                <View key={t} style={styles.cmpRow}>
                  <View style={styles.cmpCheck}>
                    <Check size={12} color={brand.navy} strokeWidth={3} />
                  </View>
                  <Text style={[styles.cmpText, bodyMed, { color: 'rgba(255,255,255,0.92)' }]}>{t}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>
        </View>
      </View>
    </View>
  );
};

/* ─── Reviews (dark, staircase on wide) ─────────────────────────────── */

const REVIEWS = [
  { name: 'Maya P.', role: 'Age group, 15', g: [C.coral, C.coralDark], text: '"Dropped from 1:09 to 1:04 in ten weeks. Honestly didn\'t think that was possible because I\'d been stuck since freshman year. My coach figured out it was my underwaters."' },
  { name: 'Amara K.', role: 'Adult learner', g: ['#5BA3B5', '#3D8294'], text: '"I\'m 47 and just learning. The AI never got annoyed with my dumb beginner questions. Did my first mile straight last week."' },
  { name: 'Jordan T.', role: 'High school, junior year', g: ['#8B6BFF', '#5C4BBE'], text: '"Used to skip two practices a week in season. Now I modify instead. Made 18 of 20 last month and PR\'d four events at conferences."' },
];

const Reviews: React.FC<{ wide: boolean; width: number }> = ({ wide, width }) => {
  const headlineSize = fluid(width, 34, 52);
  const cols = wide ? 3 : 1;
  return (
    <View style={[styles.section, { backgroundColor: brand.navy, overflow: 'hidden' }]}>
      <View style={styles.reviewsGlow} />
      <View style={styles.wrap}>
        {/* Centered header */}
        <View style={{ alignItems: 'center', marginBottom: 56 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <Star size={14} color={C.aqua} fill={C.aqua} />
            <Text style={[styles.eyebrow, displayBold, { color: C.aqua }]}>EARLY SWIMMERS</Text>
          </View>
          <Text style={[styles.reviewsH2, displayExtra, { fontSize: headlineSize, lineHeight: headlineSize * 1.04, textAlign: 'center' }]}>
            Real swimmers. <Text style={[serifItalic, { color: C.aqua, fontSize: headlineSize, lineHeight: headlineSize * 1.04 }]}>Real results.</Text>
          </Text>
          <Text style={[styles.reviewsLead, bodyMed, { textAlign: 'center', maxWidth: 540 }]}>
            Onpace is in early access. These swimmers are training with us right now — here's what they say.
          </Text>
        </View>

        {/* Aligned grid */}
        <View style={[styles.reviewGrid, { flexDirection: wide ? 'row' : 'column' }]}>
          {REVIEWS.map((r) => (
            <View key={r.name} style={[styles.reviewCard, { flex: cols > 1 ? 1 : undefined }]}>
              <ReviewBody r={r} />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const ReviewBody: React.FC<{ r: typeof REVIEWS[0] }> = ({ r }) => (
  <>
    <View style={{ flexDirection: 'row', gap: 1, marginBottom: 14 }}>
      {[0, 1, 2, 3, 4].map((s) => (
        <Star key={s} size={13} color={C.aqua} fill={C.aqua} />
      ))}
    </View>
    <Text style={[styles.reviewText, bodyMed]}>{r.text}</Text>
    <View style={styles.reviewMeta}>
      <LinearGradient
        colors={r.g as [string, string]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.reviewAv}
      >
        <Text style={[{ color: '#fff', fontSize: 13 }, displayBold]}>{r.name[0]}</Text>
      </LinearGradient>
      <View style={{ flex: 1 }}>
        <Text style={[styles.reviewName, displayBold]}>{r.name}</Text>
        <Text style={[styles.reviewRole, bodyMed]}>{r.role}</Text>
      </View>
    </View>
  </>
);

/* ─── Final CTA card ───────────────────────────────────────────────── */

const CTA_AVATARS = [
  'https://i.pravatar.cc/120?img=12',
  'https://i.pravatar.cc/120?img=32',
  'https://i.pravatar.cc/120?img=15',
  'https://i.pravatar.cc/120?img=47',
];

const Cta: React.FC<{ width: number; onCta: () => void }> = ({ width, onCta }) => {
  const [email, setEmail] = React.useState('');
  const headlineSize = fluid(width, 34, 54);
  return (
    <View style={{ paddingVertical: 90, paddingHorizontal: 20 }}>
      <View style={styles.wrap}>
        <LinearGradient
          colors={[brand.navy, brand.blue]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={styles.ctaCard}
        >
          <View style={styles.ctaGlow} />
          <View style={styles.ctaGlowAqua} />

          {/* eyebrow */}
          <View style={styles.ctaEyebrow}>
            <Sparkles size={12} color={brand.navy} />
            <Text style={[styles.ctaEyebrowText, displayBold]}>NOW IN EARLY ACCESS</Text>
          </View>

          <Text style={[styles.ctaH, displayExtra, { fontSize: headlineSize, lineHeight: headlineSize * 1.06 }]}>
            Your coach is{' '}
            <Text style={[styles.ctaH, serifItalic, { color: C.aqua, fontSize: headlineSize, lineHeight: headlineSize * 1.06 }]}>one email away.</Text>
          </Text>
          <Text style={[styles.ctaSub, bodyMed]}>
            Download the app and we'll match you with a certified coach within 48 hours. Your structured program starts day one.
          </Text>

          <AppStoreButton onPress={onCta} light />

          <View style={styles.ctaOr}>
            <View style={styles.ctaOrLine} />
            <Text style={[styles.ctaOrText, bodyMed]}>or get matched by email</Text>
            <View style={styles.ctaOrLine} />
          </View>

          <View style={styles.formRow}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@yours.com"
              placeholderTextColor="rgba(255,255,255,0.55)"
              autoCapitalize="none"
              keyboardType="email-address"
              style={[styles.formInput, bodyMed]}
            />
            <Pressable style={styles.formBtn}>
              <Text style={[{ color: brand.navy, fontSize: 14 }, displayBold]}>Notify me</Text>
              <ArrowRight size={15} color={brand.navy} />
            </Pressable>
          </View>

          {/* social proof footer */}
          <View style={styles.ctaProof}>
            <View style={{ flexDirection: 'row' }}>
              {CTA_AVATARS.map((uri, i) => (
                <Image
                  key={uri}
                  source={{ uri }}
                  style={[styles.ctaAv, { marginLeft: i === 0 ? 0 : -10 }]}
                />
              ))}
            </View>
            <Text style={[styles.ctaProofText, bodyMed]}>
              <Text style={[{ color: '#fff' }, displayBold]}>+200 swimmers</Text> already training · no credit card
            </Text>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

/* ─── Footer ───────────────────────────────────────────────────────── */

const Footer: React.FC = () => (
  <View style={styles.footer}>
    <View style={styles.wrap}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Logo size={24} textSize={18} />
          <Text style={[{ fontSize: 13, color: C.inkMuted }, bodyMed]}>· Built for swimmers, not tech people</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 28 }}>
          {['Privacy', 'Terms', 'Contact', 'Instagram'].map((l) => (
            <Text key={l} style={[{ fontSize: 14, color: C.inkSoft }, bodyMed]}>{l}</Text>
          ))}
        </View>
      </View>
    </View>
  </View>
);

/* ─── Shared bits ──────────────────────────────────────────────────── */

const SectionHead: React.FC<{ eyebrow: string; title: React.ReactNode; lead?: string; width: number }> = ({ eyebrow, title, lead, width }) => {
  const size = fluid(width, 32, 56);
  return (
    <View style={{ maxWidth: 720, marginBottom: 64 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <View style={{ width: 24, height: 1, backgroundColor: C.coral }} />
        <Text style={[styles.eyebrow, displayBold, { color: C.coral }]}>{eyebrow}</Text>
      </View>
      <Text style={[styles.h2, displayExtra, { fontSize: size, lineHeight: size * 1.04 }]}>{title}</Text>
      {lead ? <Text style={[styles.sectionLead, bodyMed]}>{lead}</Text> : null}
    </View>
  );
};

const FeatureRow: React.FC<{ children: React.ReactNode; wide: boolean; reverse?: boolean }> = ({ children, wide, reverse }) => {
  const direction: ViewStyle['flexDirection'] = wide ? (reverse ? 'row-reverse' : 'row') : 'column';
  return <View style={{ flexDirection: direction, alignItems: 'center', gap: wide ? 80 : 60 }}>{children}</View>;
};

const FeaturePhone: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <View style={{ flex: 1, minHeight: 540, alignItems: 'center', justifyContent: 'center', position: 'relative', width: '100%' }}>
    {children}
  </View>
);

const FeatureCard: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  bullets: string[];
  dark?: boolean;
  coral?: boolean;
}> = ({ eyebrow, title, body, bullets, dark, coral }) => {
  const bg = coral ? C.coral : dark ? C.ink : C.bgCard;
  const ink = dark || coral ? '#fff' : C.ink;
  const sub = dark ? 'rgba(255,255,255,0.7)' : coral ? 'rgba(255,255,255,0.85)' : C.inkSoft;
  const pillBg = dark ? 'rgba(255,255,255,0.1)' : coral ? 'rgba(255,255,255,0.2)' : C.coralBg;
  const pillText = dark || coral ? '#fff' : C.coral;
  const checkBg = dark ? 'rgba(255,255,255,0.12)' : coral ? 'rgba(255,255,255,0.25)' : C.coralBg;
  const checkColor = dark || coral ? '#fff' : C.coral;

  return (
    <View style={{ flex: 1, width: '100%' }}>
      <View style={[styles.featureCard, { backgroundColor: bg, borderColor: dark || coral ? bg : C.lineSoft }]}>
        <View style={[styles.featurePill, { backgroundColor: pillBg }]}>
          <Text style={[styles.featurePillText, displayBold, { color: pillText }]}>{eyebrow}</Text>
        </View>
        <Text style={[styles.h3, displayExtra, { color: ink }]}>{title}</Text>
        <Text style={[styles.featureBody, bodyMed, { color: sub }]}>{body}</Text>
        <View style={{ gap: 12 }}>
          {bullets.map((b) => (
            <View key={b} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
              <View style={[styles.checkBubble, { backgroundColor: checkBg }]}>
                <Check size={11} color={checkColor} strokeWidth={3} />
              </View>
              <Text style={[{ flex: 1, fontSize: 14, color: ink, lineHeight: 22 }, bodyMed]}>{b}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const FloatCard: React.FC<{ children: React.ReactNode; pos: ViewStyle; delay?: number }> = ({ children, pos, delay = 0 }) => {
  const { style: floatStyle } = useFloat(delay);
  return (
    <Animated.View style={[styles.floatCard, pos, floatStyle]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, maxWidth: 200 }}>
        {children}
      </View>
    </Animated.View>
  );
};

const BadgeIcon: React.FC<{ tint: 'coral' | 'aqua' | 'dark'; children: React.ReactNode }> = ({ tint, children }) => (
  <View
    style={[
      styles.badgeIcon,
      tint === 'coral' && { backgroundColor: C.coralBg },
      tint === 'aqua' && { backgroundColor: C.aquaBg },
      tint === 'dark' && { backgroundColor: C.ink },
    ]}
  >
    {children}
  </View>
);

const BadgeText: React.FC<{ title: string; sub: string }> = ({ title, sub }) => (
  <View>
    <Text style={[styles.badgeTitle, displayBold]}>{title}</Text>
    <Text style={[styles.badgeSub, bodyMed]}>{sub}</Text>
  </View>
);

/* ─── Styles ───────────────────────────────────────────────────────── */

const styles = StyleSheet.create({
  wrap: { width: '100%', maxWidth: 1280, marginHorizontal: 'auto', paddingHorizontal: 32 },

  /* nav */
  nav: { backgroundColor: 'rgba(245,248,255,0.78)' },
  navInner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 32, paddingVertical: 22, maxWidth: 1280, width: '100%', marginHorizontal: 'auto',
  },
  navLink: { fontSize: 15, color: C.inkSoft },
  navCta: { backgroundColor: C.coral, paddingHorizontal: 22, paddingVertical: 12, borderRadius: 999 },
  navCtaText: { color: '#fff', fontSize: 15 },

  /* logo */
  logoMark: { backgroundColor: C.coral, alignItems: 'center', justifyContent: 'center' },
  logoText: { color: C.ink, letterSpacing: -0.5 },

  /* app store button */
  appStoreBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: brand.navy, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 14,
  },
  appStoreBtnLight: { backgroundColor: '#fff' },
  appStoreSmall: { fontSize: 10, letterSpacing: 0.2, marginBottom: -2 },
  appStoreBig: { fontSize: 18, letterSpacing: -0.4 },

  /* hero */
  heroOuter: { paddingVertical: 60, position: 'relative' },
  heroGlowWrap: {
    position: 'absolute', alignSelf: 'center', top: 200,
    width: 720, height: 720, alignItems: 'center', justifyContent: 'center',
  },
  heroGlow1: {
    position: 'absolute', width: 720, height: 720, borderRadius: 360,
    backgroundColor: brand.blue, opacity: 0.03,
  },
  heroGlow2: {
    position: 'absolute', width: 560, height: 560, borderRadius: 280,
    backgroundColor: brand.blue, opacity: 0.05,
  },
  heroGlow3: {
    position: 'absolute', width: 400, height: 400, borderRadius: 200,
    backgroundColor: brand.blue, opacity: 0.08,
  },
  heroGlow4: {
    position: 'absolute', width: 260, height: 260, borderRadius: 130,
    backgroundColor: brand.blue, opacity: 0.12,
  },
  h1: { color: C.ink, letterSpacing: -2.4, marginBottom: 24 },
  lead: { fontSize: 18, color: C.inkSoft, lineHeight: 28, marginBottom: 32 },
  heroCtaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginBottom: 28 },
  btn: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 28, paddingVertical: 16, borderRadius: 999,
  },
  btnText: { fontSize: 15 },
  btnGhost: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: C.ink },
  socialProof: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  socialProofText: { fontSize: 14, color: C.inkSoft },

  accentItalic: { fontSize: 28, lineHeight: 30, color: C.ink, letterSpacing: -0.5 },
  accentSmall: { fontSize: 14, color: C.inkSoft, lineHeight: 22, marginTop: 14, maxWidth: 240 },
  avBubble: { width: 38, height: 38, borderRadius: 19, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },

  /* stats bar */
  statsBar: { backgroundColor: C.ink, padding: 28, borderRadius: 24, gap: 16 },
  statLabel: {
    fontSize: 11, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4,
  },
  statValue: { fontSize: 26, color: '#fff', letterSpacing: -0.5 },

  /* phone screen contents */
  phoneStatus: {
    paddingHorizontal: 18, paddingTop: 16,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  phoneTime: { fontSize: 12, color: brand.text },
  appCaption: { fontSize: 9, color: brand.textSubtle, letterSpacing: 0.7 },
  appH1: { fontSize: 18, color: brand.text, letterSpacing: -0.4 },
  appPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, alignSelf: 'flex-start' },
  appPillText: { fontSize: 8, letterSpacing: 0.5 },
  appPlanCard: { borderRadius: 12, padding: 10 },
  appCard: {
    backgroundColor: brand.card, borderRadius: 12, padding: 10,
    borderWidth: 1, borderColor: brand.border,
  },
  appStatRow: {
    flexDirection: 'row', marginTop: 8, paddingTop: 6,
    borderTopWidth: 1, borderTopColor: brand.border, gap: 6,
  },
  appCardLabel: { fontSize: 8, color: brand.textSubtle, letterSpacing: 0.5 },
  appCardSm: {
    backgroundColor: brand.card, borderRadius: 12, padding: 10,
    borderWidth: 1, borderColor: brand.border,
  },
  appProgressTrack: {
    height: 4, backgroundColor: '#E3E9F5', borderRadius: 2, marginTop: 6, overflow: 'hidden',
  },
  appProgressFill: { height: 4, backgroundColor: brand.blue, borderRadius: 2 },
  appCtaPrimary: {
    marginTop: 8, backgroundColor: brand.blue, borderRadius: 10, paddingVertical: 7,
    alignItems: 'center', justifyContent: 'center',
  },
  appSetRow: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 4,
  },
  appSetBadge: {
    width: 16, height: 16, borderRadius: 8, backgroundColor: brand.blue,
    alignItems: 'center', justifyContent: 'center',
  },
  appNoteBlue: {
    marginTop: 6, padding: 8, borderRadius: 8, backgroundColor: '#F4F8FF',
  },
  appNoteAqua: {
    marginTop: 4, padding: 8, borderRadius: 8, backgroundColor: '#E0F7F5',
  },
  dayPill: {
    flex: 1, height: 24, borderRadius: 7, alignItems: 'center', justifyContent: 'center',
  },
  planRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: brand.card, borderRadius: 10, borderWidth: 1, borderColor: brand.border,
    padding: 9, overflow: 'hidden',
  },
  planStripe: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 3 },
  chartRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 5, marginTop: 8, height: 56 },
  chartCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  chartBar: { width: '70%', borderTopLeftRadius: 3, borderTopRightRadius: 3 },

  /* float card */
  floatCard: {
    position: 'absolute', zIndex: 10,
    backgroundColor: '#fff', borderRadius: 14, padding: 12,
    shadowColor: brand.navy, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.12, shadowRadius: 24,
  },
  badgeIcon: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  badgeTitle: { fontSize: 13, color: C.ink },
  badgeSub: { fontSize: 11, color: C.inkSoft, marginTop: 1 },

  /* sections */
  section: { paddingVertical: 100 },
  eyebrow: { fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase' },
  h2: { color: C.ink, letterSpacing: -1.6, marginBottom: 20 },
  h3: { fontSize: 32, lineHeight: 36, color: C.ink, letterSpacing: -0.8, marginBottom: 18 },
  sectionLead: { fontSize: 18, color: C.inkSoft, lineHeight: 28, maxWidth: 580 },

  /* feature card */
  featureCard: {
    borderRadius: 24, padding: 36, borderWidth: 1, borderColor: C.lineSoft,
    shadowColor: brand.navy, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8,
  },
  featurePill: {
    alignSelf: 'flex-start', backgroundColor: C.coralBg, paddingHorizontal: 11, paddingVertical: 5, borderRadius: 999, marginBottom: 20,
  },
  featurePillText: { fontSize: 11, letterSpacing: 1, color: C.coral, textTransform: 'uppercase' },
  featureBody: { fontSize: 16, lineHeight: 24, color: C.inkSoft, marginBottom: 28 },
  checkBubble: { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 1 },

  /* comparison */
  swimGlow: {
    position: 'absolute', top: -120, left: -160, width: 420, height: 420, borderRadius: 210,
    backgroundColor: brand.aqua, opacity: 0.06,
  },
  cmpWrap: { gap: 24, alignItems: 'stretch' },
  cmpCol: { flex: 1, borderRadius: 24, padding: 32 },
  cmpAlone: {
    backgroundColor: C.bgCard, borderWidth: 1, borderColor: C.line,
  },
  cmpOnpace: {
    shadowColor: brand.navy, shadowOffset: { width: 0, height: 18 }, shadowOpacity: 0.22, shadowRadius: 40,
  },
  cmpLabel: { fontSize: 11, letterSpacing: 1.4, marginBottom: 14 },
  cmpBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start',
    backgroundColor: brand.aqua, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999,
  },
  cmpBadgeText: { fontSize: 11, letterSpacing: 1.4, color: brand.navy },
  cmpHead: { fontSize: 26, letterSpacing: -0.8, marginBottom: 18 },
  cmpRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  cmpX: {
    width: 22, height: 22, borderRadius: 11, backgroundColor: '#EEF1F6',
    alignItems: 'center', justifyContent: 'center', marginTop: 1,
  },
  cmpCheck: {
    width: 22, height: 22, borderRadius: 11, backgroundColor: brand.aqua,
    alignItems: 'center', justifyContent: 'center', marginTop: 1,
  },
  cmpText: { flex: 1, fontSize: 15, lineHeight: 22 },

  /* reviews */
  reviewsGlow: {
    position: 'absolute', top: -200, right: -150, width: 500, height: 500, borderRadius: 250,
    backgroundColor: C.aqua, opacity: 0.18,
  },
  reviewsH2: { color: '#fff', letterSpacing: -1.6, marginBottom: 18 },
  reviewsLead: { fontSize: 17, color: 'rgba(255,255,255,0.65)', lineHeight: 26 },
  reviewGrid: { gap: 20, alignItems: 'stretch' },
  reviewCard: {
    backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 18, padding: 26,
  },
  reviewMeta: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20 },
  reviewAv: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  reviewName: { fontSize: 13, color: '#fff' },
  reviewRole: { fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 1 },
  reviewText: { fontSize: 15, lineHeight: 23, color: 'rgba(255,255,255,0.9)' },

  /* cta */
  ctaCard: {
    borderRadius: 32, padding: 72, alignItems: 'center', overflow: 'hidden', position: 'relative',
  },
  ctaGlow: {
    position: 'absolute', top: -150, right: -100, width: 400, height: 400, borderRadius: 200,
    backgroundColor: brand.blue, opacity: 0.4,
  },
  ctaGlowAqua: {
    position: 'absolute', bottom: -160, left: -110, width: 380, height: 380, borderRadius: 190,
    backgroundColor: brand.aqua, opacity: 0.14,
  },
  ctaEyebrow: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: brand.aqua, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, marginBottom: 22,
  },
  ctaEyebrowText: { fontSize: 11, letterSpacing: 1.2, color: brand.navy },
  ctaH: { color: '#fff', textAlign: 'center', letterSpacing: -1.6, marginBottom: 18 },
  ctaSub: { fontSize: 16, color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginBottom: 32, maxWidth: 500, lineHeight: 24 },
  formRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', maxWidth: 480, width: '100%', justifyContent: 'center' },
  formInput: {
    flex: 1, minWidth: 200, paddingHorizontal: 22, paddingVertical: 16, borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)',
    color: '#fff', fontSize: 14,
  },
  formBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    paddingHorizontal: 26, paddingVertical: 16, borderRadius: 999, backgroundColor: '#fff',
  },
  ctaOr: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 18, maxWidth: 320, width: '100%' },
  ctaOrLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.18)' },
  ctaOrText: { fontSize: 12, color: 'rgba(255,255,255,0.6)' },
  ctaProof: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 28 },
  ctaAv: {
    width: 34, height: 34, borderRadius: 17, overflow: 'hidden',
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)', backgroundColor: brand.navy,
  },
  ctaProofText: { fontSize: 13, color: 'rgba(255,255,255,0.7)' },

  /* footer */
  footer: { paddingVertical: 56, borderTopWidth: 1, borderTopColor: C.line },
});
