export type Founder = {
  name: string
  role: string
  initials: string
  bio: string
  quote?: string
  gradient: string
  image?: string
  // A square crop centred on the face, for small round photos (public/founders/headshots)
  headshot?: string
}

export const founders: Founder[] = [
  {
    name: "Nathaniel Edem Adama",
    role: "CEO & Co-founder",
    initials: "N",
    bio: "When someone reaches breaking point, the people who love them break a little too, and rarely does anyone ask how they're doing. Nathaniel wants looking after your mind to start well before that point, for your sake and for theirs.",
    image: "/founders/Nathan-mini.jpeg",
    headshot: "/founders/headshots/nathaniel.jpg",
    gradient: "bg-gradient-to-br from-primary/30 via-accent/15 to-background",
  },
  {
    name: "Andrew Nana Beniako",
    role: "CMO & Co-founder",
    initials: "A",
    bio: "Andrew believes the most important things are hardest to say out loud. His work is making sure Xolace reaches the people who need it, which means never making them feel like they're being sold something.",
    image: "/founders/kobby-mini.jpeg",
    headshot: "/founders/headshots/andrew.jpg",
    gradient: "bg-gradient-to-br from-accent/20 via-primary/15 to-background",
  },
  {
    name: "Emmanuel Acquah",
    role: "COO & Co-founder",
    initials: "E",
    bio: "Emmanuel keeps everything moving so the team can focus on building. He believes the best infrastructure is the kind you never notice, because it's always there, quietly working.",
    image: "/founders/kwame.jpeg",
    headshot: "/founders/headshots/emmanuel-acquah.jpg",
    gradient: "bg-gradient-to-br from-primary/20 via-accent/20 to-background",
  },
  {
    name: "Emmanuel Somuah",
    role: "CTO & Co-founder",
    initials: "E",
    bio: "Emmanuel built the systems that make Xolace feel instant and human at the same time. He believes technology should disappear. What matters is whether someone felt heard.",
    image: "/founders/esomuah.jpeg",
    headshot: "/founders/headshots/emmanuel-somuah.jpg",
    gradient: "bg-gradient-to-br from-accent/25 via-primary/10 to-background",
  },
]
