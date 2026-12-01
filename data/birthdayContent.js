/**
 * Centralized Birthday Content Configuration
 * ------------------------------------------
 * Edit this single file to personalize every text, love game message,
 * love letter paragraph, reason card, and background music path across the site.
 */

export const birthdayContent = {
  recipient: {
    // Replace with her name or affectionate nickname
    name: "My Love",
    nickname: "My Favorite Person",
    // Fixed special birth date displayed on the birthday reveal plaque
    specialDate: {
      month: "Mangsir",
      day: "16",
      year: "",
      caption: "A Day Worth Celebrating",
    },
  },

  opening: {
    headline: "Something special is waiting for you...",
    subtext: "Turn up your sound softly, take a breath, and open your gift.",
    buttonLabel: "Open Your Surprise",
  },

  hero: {
    eyebrow: "A Personal Digital Love Letter",
    headline: "Happy Birthday, My Love ❤️",
    subtitle:
      "Today is not just another day. It's the day someone incredibly special came into this world.",
    scrollPrompt: "Scroll gently to begin",
  },

  loveGame: {
    eyebrow: "Chapter I · Play With Me",
    heading: "A Little Love Game",
    description:
      "Flip and match all six golden pairs to unlock a secret birthday note.",
    resetLabel: "Play Again",
    winTitle: "You Matched Every Heart!",
    winMessage:
      "Secret Birthday Note Unlocked: May every little joy you bring into my life come back to you a thousand times over today. ❤️",
    pairs: [
      {
        id: "heart",
        label: "Forever Heart",
        note: "You have my whole heart, today and always.",
      },
      {
        id: "star",
        label: "Guiding Star",
        note: "You shine brighter than you even realize.",
      },
      {
        id: "rose",
        label: "Blush Rose",
        note: "Every day feels softer and sweeter with you.",
      },
      {
        id: "moon",
        label: "Midnight Moon",
        note: "My favorite calm at the end of any day.",
      },
      {
        id: "crown",
        label: "Birthday Queen",
        note: "Today is all about celebrating wonderful you.",
      },
      {
        id: "sparkle",
        label: "Pure Magic",
        note: "Here is to a year full of magic and smiles.",
      },
    ],
  },

  letter: {
    eyebrow: "Chapter II · Written For You",
    heading: "A Little Letter From My Heart",
    envelopeLabel: "For You, Always",
    envelopePrompt: "Tap the wax seal to open",
    replayLabel: "Read Again",
    skipLabel: "Reveal Full Letter",
    signature: "With all my love,",
    senderName: "Yours",
    body: `To the most special person in my life,

I don't know if words will ever be enough to explain how much you mean to me. You make ordinary days feel special, and your presence brings happiness into my life in ways I cannot describe.

On your birthday, I wish you endless happiness, success, peace, and everything your heart desires.

Thank you for being you. Never stop smiling, because your smile is one of my favorite things in this world.

Happy Birthday, my love. ❤️`,
  },

  reasons: {
    eyebrow: "Chapter III · Little Truths",
    heading: "Reasons Why You're Special",
    subheading: "Tap any card to reveal a quiet truth from my heart.",
    items: [
      {
        id: "reason-1",
        number: "01",
        title: "Your beautiful smile.",
        detail:
          "It changes the entire atmosphere of a room and turns the simplest moments into my favorite ones.",
      },
      {
        id: "reason-2",
        number: "02",
        title: "The way you make me laugh.",
        detail:
          "Even on the longest days, your warmth and humor find a way to make everything feel lighter.",
      },
      {
        id: "reason-3",
        number: "03",
        title: "Your kindness.",
        detail:
          "The gentle, thoughtful way you care for others makes every place you step into a softer world.",
      },
      {
        id: "reason-4",
        number: "04",
        title: "Your little habits.",
        detail:
          "All the small, effortless details that are uniquely yours — the things I notice and adore most.",
      },
      {
        id: "reason-5",
        number: "05",
        title: "The happiness you bring into my life.",
        detail:
          "Simply having you beside me brings a peace and joy that words never quite manage to capture.",
      },
      {
        id: "reason-6",
        number: "06",
        title: "Simply being yourself.",
        detail:
          "You never have to be anything other than who you are. Just being you is everything.",
      },
    ],
  },

  celebration: {
    eyebrow: "Chapter IV · Celebration",
    heading: "Make a Birthday Wish",
    instruction: "Tap each candle flame to blow them out, or blow them all at once.",
    blowAllLabel: "Blow Out Candles",
    relightLabel: "Relight Candles",
    message:
      "May every dream you hold close to your heart come true. You deserve all the beautiful things life has to offer.",
    wishInputPlaceholder: "Write a quiet wish for your new year...",
    wishButtonLabel: "Send Wish to the Stars",
    wishConfirmedText: "Your wish has been tucked safely into tonight's sky ✨",
  },

  finalSurprise: {
    eyebrow: "Always & Forever",
    lineOne: "And if I could make one wish today...",
    lineTwo: "It would be to see you smile, today and every day after.",
    closing: "Happy Birthday, My Favorite Person. ❤️",
    replayButton: "Experience From the Beginning",
  },

  music: {
    /**
     * To use a custom birthday MP3 file instead of the built-in Happy Birthday tune:
     * 1. Place the audio file inside `public/audio/` (e.g. `public/audio/happy-birthday.mp3`)
     * 2. Set backgroundMusicPath to "/audio/happy-birthday.mp3"
     * Leave as "" to play the built-in soft music-box "Happy Birthday to You" melody.
     */
    backgroundMusicPath: "",
    trackTitle: "Happy Birthday Melody",
  },
};
