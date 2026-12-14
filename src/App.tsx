import { Global, css, keyframes } from '@emotion/react'
import { useEffect, useState } from 'react'

type Workday = {
  id: string
  day: string
  date: string
  gift: string
  giftEmoji: string
  color: string
}

const workdays: Workday[] = [
  {
    id: '2026-12-14',
    day: 'Maandag',
    date: '14 december',
    gift: 'Een rug massage',
    giftEmoji: '🧴',
    color: '#cdeccf',
  },
  {
    id: '2026-12-15',
    day: 'Dinsdag',
    date: '15 december',
    gift: 'Iets lekkers voor bij de koffie',
    giftEmoji: '🍪',
    color: '#ffc9d8',
  },
  {
    id: '2026-12-16',
    day: 'Woensdag',
    date: '16 december',
    gift: 'Een uur lang kriebelen',
    giftEmoji: '🫶🏻',
    color: '#e2d4ff',
  },
  {
    id: '2026-12-17',
    day: 'Donderdag',
    date: '17 december',
    gift: 'Een lieve verrassing',
    giftEmoji: '💌',
    color: '#cde8ff',
  },
  {
    id: '2026-12-21',
    day: 'Maandag',
    date: '21 december',
    gift: 'Een verlofpakketje!',
    giftEmoji: '🎁',
    color: '#ffe49f',
  },
]

const storageKey = 'eef-verlof-afgevinkte-dagen'

const bounce = keyframes({
  '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
  '50%': { transform: 'translateY(-8px) rotate(2deg)' },
})

const pop = keyframes({
  '0%': { transform: 'scale(0.65) rotate(-8deg)', opacity: 0 },
  '70%': { transform: 'scale(1.08) rotate(2deg)', opacity: 1 },
  '100%': { transform: 'scale(1) rotate(0)', opacity: 1 },
})

const float = keyframes({
  from: { transform: 'translateY(110vh) rotate(0deg)' },
  to: { transform: 'translateY(-20vh) rotate(540deg)' },
})

const celebrationIn = keyframes({
  from: { opacity: 0, transform: 'scale(.82) rotate(-4deg)' },
  to: { opacity: 1, transform: 'scale(1) rotate(0)' },
})

const overlayIn = keyframes({
  from: { opacity: 0, backdropFilter: 'blur(0)' },
  to: { opacity: 1, backdropFilter: 'blur(7px)' },
})

const suspenseShake = keyframes({
  '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
  '20%': { transform: 'rotate(-5deg) scale(1.03)' },
  '40%': { transform: 'rotate(5deg) scale(1.03)' },
  '60%': { transform: 'rotate(-3deg) scale(1.05)' },
  '80%': { transform: 'rotate(3deg) scale(1.05)' },
})

const cardRumble = keyframes({
  '0%, 12%': { transform: 'translate(0, 0) rotate(0deg) scale(1)' },
  '20%': { transform: 'translate(-2px, 1px) rotate(-0.5deg) scale(1.01)' },
  '28%': { transform: 'translate(2px, -1px) rotate(0.5deg) scale(1.01)' },
  '36%': { transform: 'translate(-3px, 0) rotate(-1deg) scale(1.02)' },
  '44%': { transform: 'translate(3px, -2px) rotate(1deg) scale(1.02)' },
  '52%': { transform: 'translate(-4px, 2px) rotate(-1.5deg) scale(1.03)' },
  '60%': { transform: 'translate(4px, -2px) rotate(1.5deg) scale(1.03)' },
  '68%': { transform: 'translate(-5px, 1px) rotate(-2deg) scale(1.04)' },
  '76%': { transform: 'translate(5px, -2px) rotate(2deg) scale(1.04)' },
  '84%': { transform: 'translate(-4px, 2px) rotate(-1deg) scale(1.05)' },
  '92%': { transform: 'translate(4px, -2px) rotate(1deg) scale(1.06)' },
  '100%': { transform: 'translate(0, 0) rotate(0deg) scale(1.08)' },
})

const suspenseDot = keyframes({
  '0%, 60%, 100%': { opacity: 0.25, transform: 'translateY(0)' },
  '30%': { opacity: 1, transform: 'translateY(-7px)' },
})

const spin = keyframes({
  to: { transform: 'rotate(360deg)' },
})

const confettiFall = keyframes({
  from: { transform: 'translateY(-20vh) rotate(0deg)' },
  to: { transform: 'translateY(120vh) rotate(720deg)' },
})

const classes = {
  global: css({
    '@import':
      "url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&family=Gochi+Hand&display=swap')",
    '*': { boxSizing: 'border-box' },
    html: { minWidth: 320, background: '#fff8e7' },
    body: {
      margin: 0,
      minWidth: 320,
      minHeight: '100vh',
      color: '#392f3d',
      fontFamily: "'DM Sans', sans-serif",
      background:
        'radial-gradient(circle at 12% 18%, rgba(255, 202, 217, .55) 0 2px, transparent 3px), radial-gradient(circle at 82% 10%, rgba(135, 205, 190, .55) 0 3px, transparent 4px), #fff8e7',
      backgroundSize: '38px 38px, 52px 52px',
    },
    button: { font: 'inherit' },
  }),
  page: css({
    position: 'relative',
    isolation: 'isolate',
    minHeight: '100vh',
    overflow: 'hidden',
    padding: '56px 20px 36px',
    '@media (max-width: 600px)': { paddingTop: 36 },
  }),
  content: css({
    position: 'relative',
    zIndex: 2,
    width: 'min(1050px, 100%)',
    margin: '0 auto',
  }),
  header: css({
    maxWidth: 760,
    margin: '0 auto 36px',
    textAlign: 'center',
  }),
  eyebrow: css({
    display: 'inline-block',
    margin: 0,
    padding: '7px 16px',
    border: '2px solid #392f3d',
    borderRadius: 999,
    background: '#ffffff',
    boxShadow: '3px 3px 0 #392f3d',
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    transform: 'rotate(-2deg)',
  }),
  title: css({
    margin: '24px 0 24px',
    fontFamily: "'Gochi Hand', cursive",
    fontSize: 'clamp(48px, 8vw, 82px)',
    fontWeight: 400,
    lineHeight: 0.96,
    letterSpacing: -1,
  }),
  titleAccent: css({ color: '#e45d81' }),
  intro: css({
    maxWidth: 600,
    margin: '0 auto',
    color: '#655b68',
    fontSize: 'clamp(16px, 2.5vw, 19px)',
    lineHeight: 1.6,
  }),
  progressCard: css({
    display: 'grid',
    gridTemplateColumns: 'auto 1fr auto',
    alignItems: 'center',
    gap: 18,
    maxWidth: 720,
    margin: '30px auto 0',
    padding: '15px 20px',
    border: '2px solid #392f3d',
    borderRadius: 18,
    background: 'rgba(255, 255, 255, .86)',
    boxShadow: '5px 5px 0 rgba(57, 47, 61, .85)',
    '@media (max-width: 520px)': {
      gridTemplateColumns: '1fr auto',
      gap: '10px 14px',
    },
  }),
  progressText: css({ fontWeight: 700, whiteSpace: 'nowrap' }),
  progressTrack: css({
    height: 13,
    overflow: 'hidden',
    border: '2px solid #392f3d',
    borderRadius: 999,
    background: '#f0e9da',
    '@media (max-width: 520px)': { gridColumn: '1 / -1', gridRow: 2 },
  }),
  progressFill: css({
    height: '100%',
    borderRadius: 999,
    background: 'linear-gradient(90deg, #f07999, #ffc85e)',
    transition: 'width 500ms cubic-bezier(.2,.8,.2,1)',
  }),
  calendar: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
    gap: 17,
    alignItems: 'stretch',
    '@media (max-width: 900px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
    '@media (max-width: 520px)': { gridTemplateColumns: '1fr' },
  }),
  dayCard: css({
    position: 'relative',
    minHeight: 310,
    padding: 0,
    overflow: 'hidden',
    border: '2px solid #392f3d',
    borderRadius: 24,
    color: 'inherit',
    cursor: 'pointer',
    boxShadow: '6px 6px 0 #392f3d',
    textAlign: 'left',
    transition: 'transform 180ms ease, box-shadow 180ms ease',
    '&:hover': {
      transform: 'translate(-2px, -3px) rotate(-0.5deg)',
      boxShadow: '9px 10px 0 #392f3d',
    },
    '&:focus-visible': {
      outline: '4px solid #276f65',
      outlineOffset: 4,
    },
    '&[aria-pressed="true"]': {
      boxShadow: '3px 3px 0 #392f3d',
      transform: 'translate(3px, 3px)',
    },
    '&[data-opening="true"]': {
      zIndex: 5,
      pointerEvents: 'none',
      boxShadow: '10px 12px 0 #392f3d',
      animation: `${cardRumble} 1250ms cubic-bezier(.36,.07,.19,.97) both`,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      filter: 'saturate(.45)',
      opacity: 0.72,
      boxShadow: '3px 3px 0 rgba(57, 47, 61, .65)',
    },
    '&:disabled:hover': {
      transform: 'none',
      boxShadow: '3px 3px 0 rgba(57, 47, 61, .65)',
    },
  }),
  dayTop: css({
    display: 'flex',
    minHeight: 98,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    padding: '17px 17px 14px',
    borderBottom: '2px dashed rgba(57, 47, 61, .45)',
  }),
  weekday: css({
    display: 'block',
    fontFamily: "'Gochi Hand', cursive",
    fontSize: 27,
    lineHeight: 1,
  }),
  date: css({ display: 'block', marginTop: 6, fontSize: 13, fontWeight: 700 }),
  checkbox: css({
    display: 'grid',
    width: 42,
    height: 42,
    flex: '0 0 auto',
    placeItems: 'center',
    border: '2px solid #392f3d',
    borderRadius: 13,
    background: '#fff',
    boxShadow: '2px 2px 0 #392f3d',
    fontSize: 26,
    fontWeight: 700,
  }),
  giftArea: css({
    display: 'flex',
    minHeight: 210,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    textAlign: 'center',
  }),
  closedGift: css({
    fontSize: 64,
    filter: 'grayscale(.25)',
    animation: `${bounce} 2.3s ease-in-out infinite`,
  }),
  lockedGift: css({
    fontSize: 56,
    filter: 'grayscale(.35)',
  }),
  hint: css({
    maxWidth: 150,
    margin: '10px auto 0',
    color: '#655b68',
    fontSize: 14,
    lineHeight: 1.35,
  }),
  revealedGift: css({
    animation: `${pop} 420ms cubic-bezier(.2,.9,.3,1.2) both`,
  }),
  giftEmoji: css({ display: 'block', fontSize: 58 }),
  giftLabel: css({
    display: 'block',
    marginTop: 9,
    fontFamily: "'Gochi Hand', cursive",
    fontSize: 23,
    lineHeight: 1.15,
  }),
  doneLabel: css({
    display: 'inline-block',
    marginTop: 12,
    padding: '4px 10px',
    borderRadius: 99,
    background: 'rgba(255, 255, 255, .6)',
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: 'uppercase',
  }),
  finished: css({
    margin: '35px auto 0',
    padding: '26px 24px',
    border: '2px solid #392f3d',
    borderRadius: 24,
    background: '#fff',
    boxShadow: '6px 6px 0 #392f3d',
    textAlign: 'center',
    animation: `${pop} 500ms ease both`,
  }),
  finishedTitle: css({
    margin: 0,
    fontFamily: "'Gochi Hand', cursive",
    fontSize: 'clamp(36px, 6vw, 54px)',
    fontWeight: 400,
    color: '#d94f75',
  }),
  finishedText: css({ margin: '8px 0 0', fontSize: 18 }),
  footer: css({
    marginTop: 28,
    textAlign: 'center',
    color: '#756b78',
    fontSize: 13,
  }),
  resetButton: css({
    marginLeft: 8,
    padding: 0,
    border: 0,
    borderBottom: '1px solid currentColor',
    color: 'inherit',
    background: 'transparent',
    cursor: 'pointer',
  }),
  confetti: css({
    position: 'absolute',
    zIndex: 1,
    bottom: -30,
    width: 11,
    height: 22,
    borderRadius: 3,
    opacity: 0.65,
    pointerEvents: 'none',
    animation: `${float} 8s linear infinite`,
  }),
  celebrationOverlay: css({
    position: 'fixed',
    zIndex: 100,
    inset: 0,
    display: 'grid',
    overflow: 'hidden',
    placeItems: 'center',
    padding: 20,
    background: 'rgba(57, 47, 61, .82)',
    backdropFilter: 'blur(7px)',
    animation: `${overlayIn} 500ms ease-out both`,
  }),
  celebrationRays: css({
    position: 'absolute',
    width: 'min(950px, 145vw)',
    aspectRatio: '1',
    borderRadius: '50%',
    background:
      'repeating-conic-gradient(from 0deg, rgba(255,255,255,.2) 0deg 9deg, transparent 9deg 20deg)',
    animation: `${spin} 22s linear infinite`,
    transition: 'opacity 700ms ease',
  }),
  celebrationConfetti: css({
    position: 'absolute',
    top: -30,
    width: 13,
    height: 24,
    borderRadius: 3,
    pointerEvents: 'none',
    animation: `${confettiFall} 3.8s linear infinite`,
  }),
  celebrationCard: css({
    position: 'relative',
    zIndex: 2,
    width: 'min(520px, 100%)',
    padding: '34px 30px 30px',
    border: '3px solid #392f3d',
    borderRadius: 32,
    background: '#fff8e7',
    boxShadow: '10px 12px 0 #f4c453, 15px 18px 0 #392f3d',
    textAlign: 'center',
    animation: `${celebrationIn} 560ms cubic-bezier(.15,.9,.25,1.25) both`,
  }),
  suspenseCard: css({
    position: 'relative',
    zIndex: 2,
    width: 'min(520px, 100%)',
    padding: '42px 30px 38px',
    border: '3px solid #392f3d',
    borderRadius: 32,
    background: '#fff8e7',
    boxShadow: '10px 12px 0 #8e75d4, 15px 18px 0 #392f3d',
    textAlign: 'center',
    animation: `${celebrationIn} 700ms cubic-bezier(.2,.8,.2,1) both`,
  }),
  suspenseTitle: css({
    margin: '18px 0 0',
    fontFamily: "'Gochi Hand', cursive",
    fontSize: 'clamp(38px, 8vw, 58px)',
    fontWeight: 400,
    lineHeight: 1,
  }),
  suspenseGift: css({
    display: 'block',
    margin: '26px 0 18px',
    fontSize: 'clamp(82px, 20vw, 120px)',
    lineHeight: 1,
    animation: `${suspenseShake} 820ms ease-in-out 650ms infinite`,
  }),
  suspenseText: css({
    margin: 0,
    color: '#655b68',
    fontSize: 17,
  }),
  suspenseDots: css({
    display: 'flex',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
  }),
  suspenseDot: css({
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: '#d94f75',
    animation: `${suspenseDot} 900ms ease-in-out infinite`,
  }),
  celebrationKicker: css({
    display: 'inline-block',
    margin: 0,
    padding: '6px 14px',
    border: '2px solid #392f3d',
    borderRadius: 999,
    background: '#ffc9d8',
    boxShadow: '3px 3px 0 #392f3d',
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    transform: 'rotate(-3deg)',
  }),
  celebrationTitle: css({
    margin: '19px 0 0',
    fontFamily: "'Gochi Hand', cursive",
    fontSize: 'clamp(44px, 10vw, 70px)',
    fontWeight: 400,
    lineHeight: 0.95,
    color: '#d94f75',
  }),
  celebrationEmoji: css({
    display: 'block',
    margin: '20px 0 10px',
    fontSize: 'clamp(74px, 18vw, 110px)',
    lineHeight: 1,
    animation: `${bounce} 1s ease-in-out infinite`,
  }),
  celebrationGift: css({
    display: 'block',
    maxWidth: 390,
    margin: '0 auto',
    fontFamily: "'Gochi Hand', cursive",
    fontSize: 'clamp(25px, 5vw, 34px)',
    lineHeight: 1.15,
  }),
  celebrationText: css({
    margin: '14px 0 22px',
    color: '#655b68',
    lineHeight: 1.5,
  }),
  celebrationButton: css({
    minWidth: 160,
    padding: '12px 24px',
    border: '2px solid #392f3d',
    borderRadius: 999,
    color: '#392f3d',
    background: '#cdeccf',
    boxShadow: '4px 4px 0 #392f3d',
    cursor: 'pointer',
    fontWeight: 800,
    transition: 'transform 150ms ease, box-shadow 150ms ease',
    '&:hover': {
      transform: 'translate(-2px, -2px)',
      boxShadow: '6px 6px 0 #392f3d',
    },
    '&:active': {
      transform: 'translate(2px, 2px)',
      boxShadow: '2px 2px 0 #392f3d',
    },
    '&:focus-visible': {
      outline: '4px solid #fff',
      outlineOffset: 4,
    },
  }),
}

function getTodayId() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function getStoredDays() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    const todayId = getTodayId()

    return Array.isArray(stored)
      ? stored.filter(
        (day): day is string =>
          typeof day === 'string' &&
          day <= todayId &&
          workdays.some((workday) => workday.id === day),
      )
      : []
  } catch {
    return []
  }
}

function App() {
  const [completedDays, setCompletedDays] = useState<string[]>(getStoredDays)
  const [celebration, setCelebration] = useState<Workday | null>(null)
  const [isRevealed, setIsRevealed] = useState(false)
  const [openingDayId, setOpeningDayId] = useState<string | null>(null)
  const todayId = getTodayId()
  const completedCount = completedDays.length
  const remainingCount = workdays.length - completedCount
  const isFinished = remainingCount === 0

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(completedDays))
  }, [completedDays])

  useEffect(() => {
    if (!celebration) {
      return
    }

    const revealTimer = window.setTimeout(() => {
      setCompletedDays((current) =>
        current.includes(celebration.id)
          ? current
          : [...current, celebration.id],
      )
      setIsRevealed(true)
    }, 2400)

    return () => window.clearTimeout(revealTimer)
  }, [celebration])

  useEffect(() => {
    if (!openingDayId) {
      return
    }

    const openingTimer = window.setTimeout(() => {
      const workday = workdays.find((day) => day.id === openingDayId)

      setIsRevealed(false)
      setCelebration(workday ?? null)
      setOpeningDayId(null)
    }, 1250)

    return () => window.clearTimeout(openingTimer)
  }, [openingDayId])

  const toggleDay = (dayId: string) => {
    const isAlreadyCompleted = completedDays.includes(dayId)

    if (openingDayId) {
      return
    }

    if (isAlreadyCompleted) {
      setCompletedDays((current) => current.filter((id) => id !== dayId))
      return
    }

    setOpeningDayId(dayId)
  }

  return (
    <>
      <Global styles={classes.global} />
      <main css={classes.page}>
        {isFinished &&
          Array.from({ length: 18 }, (_, index) => (
            <span
              key={index}
              css={classes.confetti}
              style={{
                left: `${(index * 37) % 100}%`,
                background: ['#f07999', '#67b9aa', '#f4c453', '#8e75d4'][
                  index % 4
                ],
                animationDelay: `${(index % 7) * -1.1}s`,
                animationDuration: `${7 + (index % 5)}s`,
              }}
            />
          ))}

        <div css={classes.content}>
          <header css={classes.header}>
            <p css={classes.eyebrow}>Nog heel even volhouden</p>
            <h1 css={classes.title}>
              Lekker aftellen tot je{' '}
              <span css={classes.titleAccent}>verlof!</span>
            </h1>
            <p css={classes.intro}>
              Nog vijf werkdagen te gaan. Vink iedere dag af en ontdek het
              kleine presentje dat erbij hoort.
            </p>

            <div css={classes.progressCard} aria-live="polite">
              <span css={classes.progressText}>
                {isFinished
                  ? 'Verlof!'
                  : `${remainingCount} ${remainingCount === 1 ? 'dag' : 'dagen'} te gaan`}
              </span>
              <div
                css={classes.progressTrack}
                role="progressbar"
                aria-label="Voortgang tot het verlof"
                aria-valuemin={0}
                aria-valuemax={workdays.length}
                aria-valuenow={completedCount}
              >
                <div
                  css={classes.progressFill}
                  style={{ width: `${(completedCount / workdays.length) * 100}%` }}
                />
              </div>
              <span>
                {completedCount}/{workdays.length} ✓
              </span>
            </div>
          </header>

          <section css={classes.calendar} aria-label="Aftelkalender">
            {workdays.map((workday) => {
              const isCompleted = completedDays.includes(workday.id)
              const isLocked = workday.id > todayId
              const isOpening = openingDayId === workday.id

              return (
                <button
                  key={workday.id}
                  type="button"
                  css={classes.dayCard}
                  style={{ background: workday.color }}
                  aria-pressed={isCompleted}
                  aria-busy={isOpening}
                  data-opening={isOpening}
                  aria-label={`${workday.day} ${workday.date}: ${isLocked
                    ? 'nog vergrendeld'
                    : isCompleted
                      ? 'afgevinkt'
                      : 'nog af te vinken'
                    }`}
                  disabled={isLocked}
                  onClick={() => toggleDay(workday.id)}
                >
                  <span css={classes.dayTop}>
                    <span>
                      <span css={classes.weekday}>{workday.day}</span>
                      <span css={classes.date}>{workday.date}</span>
                    </span>
                    <span css={classes.checkbox} aria-hidden="true">
                      {isLocked ? '🔒' : isCompleted ? '✓' : ''}
                    </span>
                  </span>

                  <span css={classes.giftArea}>
                    {isLocked ? (
                      <>
                        <span css={classes.lockedGift} aria-hidden="true">
                          🔒
                        </span>
                        <span css={classes.hint}>
                          Beschikbaar op {workday.day.toLowerCase()}{' '}
                          {workday.date}
                        </span>
                      </>
                    ) : isCompleted ? (
                      <span css={classes.revealedGift}>
                        <span css={classes.giftEmoji}>{workday.giftEmoji}</span>
                        <span css={classes.giftLabel}>{workday.gift}</span>
                        <span css={classes.doneLabel}>Verdiend!</span>
                      </span>
                    ) : (
                      <>
                        <span css={classes.closedGift} aria-hidden="true">
                          🎀
                        </span>
                        <span css={classes.hint}>
                          Klik om deze werkdag af te vinken
                        </span>
                      </>
                    )}
                  </span>
                </button>
              )
            })}
          </section>

          {isFinished && (
            <section css={classes.finished} aria-live="polite">
              <h2 css={classes.finishedTitle}>Hoera, het verlof begint! 🎉</h2>
              <p css={classes.finishedText}>
                Geniet van de rust, de gezelligheid en alle mooie momenten.
              </p>
            </section>
          )}

          <footer css={classes.footer}>
            Het is bijnaaaaa zo ver!
            {completedCount > 0 && (
              <button
                type="button"
                css={classes.resetButton}
                onClick={() => setCompletedDays([])}
              >
                Opnieuw beginnen
              </button>
            )}
          </footer>
        </div>
      </main>

      {celebration && (
        <div
          css={classes.celebrationOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="celebration-title"
        >
          <div
            css={classes.celebrationRays}
            aria-hidden="true"
            style={{ opacity: isRevealed ? 1 : 0.12 }}
          />
          {isRevealed &&
            Array.from({ length: 34 }, (_, index) => (
              <span
                key={index}
                css={classes.celebrationConfetti}
                aria-hidden="true"
                style={{
                  left: `${(index * 29) % 100}%`,
                  background: ['#f07999', '#67b9aa', '#f4c453', '#8e75d4'][
                    index % 4
                  ],
                  animationDelay: `${(index % 11) * -0.34}s`,
                  animationDuration: `${2.8 + (index % 5) * 0.35}s`,
                }}
              />
            ))}

          {isRevealed ? (
            <div css={classes.celebrationCard}>
              <p css={classes.celebrationKicker}>Werkdag afgevinkt!</p>
              <h2 id="celebration-title" css={classes.celebrationTitle}>
                Tadaaaa! 🎉
              </h2>
              <span css={classes.celebrationEmoji} aria-hidden="true">
                {celebration.giftEmoji}
              </span>
              <span css={classes.celebrationGift}>{celebration.gift}</span>
              <p css={classes.celebrationText}>
                Weer een dag dichter bij je welverdiende verlof.
              </p>
              <button
                type="button"
                css={classes.celebrationButton}
                autoFocus
                onClick={() => setCelebration(null)}
              >
                Jaaa! ✨
              </button>
            </div>
          ) : (
            <div css={classes.suspenseCard}>
              <p css={classes.celebrationKicker}>Even wachten...</p>
              <h2 id="celebration-title" css={classes.suspenseTitle}>
                Klaar voor je verrassing?
              </h2>
              <span css={classes.suspenseGift} aria-hidden="true">
                🎁
              </span>
              <p css={classes.suspenseText}>Daar komt-ie...</p>
              <span css={classes.suspenseDots} aria-hidden="true">
                {[0, 1, 2].map((index) => (
                  <span
                    key={index}
                    css={classes.suspenseDot}
                    style={{ animationDelay: `${index * 180}ms` }}
                  />
                ))}
              </span>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default App
