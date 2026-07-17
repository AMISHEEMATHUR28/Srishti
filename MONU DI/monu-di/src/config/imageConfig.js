import { readStoredConfig } from "./configUtils";

export const defaultImageConfig = {
  profile: {
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&w=400&h=400&fit=crop",
  },
  heroImages: [
    "https://images.unsplash.com/photo-1502768040783-423da5fd5fa0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwzfHxjaW5lbWF0aWMlMjB3b21hbnxlbnwwfHx8fDE3ODQyODYwNDd8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1611339641187-9da7660e05cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHw0fHxjaW5lbWF0aWMlMjB3b21hbnxlbnwwfHx8fDE3ODQyODYwNDd8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwyfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MHx8fHwxNzg0Mjg2MDQ3fDA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1530789253388-582c481c54b0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHw0fHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MHx8fHwxNzg0Mjg2MDQ3fDA&ixlib=rb-4.1.0&q=85",
  ],
  posters: [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjB3b21hbnxlbnwwfHx8fDE3ODQyODYwNDd8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1609062757924-6c2d01b3b422?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxjaW5lbWF0aWMlMjB3b21hbiB8ZW58MHx8fHwxNzg0MjA0N3ww&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwyfHxiaXJ0aGRheSUyMGNlbGVicmF0aW9ufGVufDB8fHx8MTc4NDI4NjA0N3ww&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHw0fHxiaXJ0aGRheSUyMGNlbGVicmF0aW9ufGVufDB8fHx8MTc4NDI4NjA0N3ww&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwzfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MHx8fHwxNzg0Mjg2MDQ3fDA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MHx8fHwxNzg0Mjg2MDQ3fDA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1617194480887-249f4f9b6287?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTJ8MHwxfHNlYXJjaHwyfHx3b21hbiUyMGxpZmVzdHlsZXxlbnwwfHx8fDE3ODQyODYwNTN8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1519419691348-3b3433c4c20e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTJ8MHwxfHNlYXJjaHwzfHx3b21hbiUyMGxpZmVzdHlsZXxlbnwwfHx8fDE3ODQyODYwNTN8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1622347196821-2e71f9a7ebfc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTJ8MHwxfHNlYXJjaHw0fHx3b21hbiUyMGxpZmVzdHlsZXxlbnwwfHx8fDE3ODQyODYwNTN8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1539343915366-4da26f7a1f2c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTJ8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGxpZmVzdHlsZXxlbnwwfHx8fDE3ODQyODYwNTN8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1699730164892-d7c433524ff3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHw0fHxmcmllbmRzJTIwY2VsZWJyYXRpb258ZW58MHx8fHwxNzg0Mjg2MDUzfDA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1743044881358-f39c00fc962c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwyfHxjaXR5JTIwY29mZmVlfGVufDB8fHx8MTc4NDI4NjA1M3ww&ixlib=rb-4.1.0&q=85",
  ],
};

const getImageConfig = () => readStoredConfig("imageConfig", defaultImageConfig);

export const imageConfig = getImageConfig();

export const reloadImageConfig = () => getImageConfig();

export default imageConfig;
