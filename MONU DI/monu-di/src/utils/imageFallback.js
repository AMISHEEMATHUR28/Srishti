export const setImageFallback = (event, fallbackSrc) => {
  const image = event.currentTarget;

  if (!fallbackSrc || image.dataset.fallbackApplied === "true") {
    return;
  }

  image.dataset.fallbackApplied = "true";
  image.src = fallbackSrc;
};
