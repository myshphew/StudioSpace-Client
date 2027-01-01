/** Photos from Unsplash for the site's own pages. Photos of studios and categories are in the database. */
const base = (id: string) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=1600&auto=format&fit=crop`;

export const IMG = {
  photoStudioCyc: base("1471341971476-ae15ff5dd4ea"),
  photographerStreet: base("1493863641943-9b68992a8d07"),
  musicRoomGuitars: base("1598488035139-bdbb2231ce04"),
  stageMic: base("1516280440614-37939bbacd81"),
  sm7bDark: base("1590602847861-f357a9332bbc"),
} as const;
