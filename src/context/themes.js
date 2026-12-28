export const themes = [
  {
    id: "blue",
    name: "Royal Blue",
    color: "#155EEF",
  },
  {
    id: "teal",
    name: "Emerald Teal",
    color: "#087F8C",
  },
  {
    id: "purple",
    name: "Royal Purple",
    color: "#6941C6",
  },
];

export const validTheme = (value) =>
  themes.some((theme) => theme.id === value) ? value : "blue";