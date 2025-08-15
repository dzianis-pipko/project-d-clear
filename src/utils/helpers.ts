import React, { useEffect, useRef, useState } from "react";

export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    const media: MediaQueryList = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }

    const listener = (): void => {
      setMatches(media.matches);
    };

    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", listener);
    } else {
      media.addListener(listener);
    }

    return () => {
      if (typeof media.removeEventListener === "function") {
        media.removeEventListener("change", listener);
      } else {
        media.removeListener(listener);
      }
    };
  }, [matches, query]);

  return matches;
};

export const useTitle = (title: string | undefined) => {
  const documentDefined: boolean = typeof document !== "undefined";
  const originalTitle: React.MutableRefObject<string | null> = useRef(
    documentDefined ? document.title : null
  );

  useEffect(() => {
    if (!documentDefined) return;

    if (document.title !== title && typeof title === "string") {
      document.title = title;
    }

    return () => {
      if (originalTitle.current != null) {
        document.title = originalTitle.current;
      }
    };
  }, []);
};

export const parseCookie = (str: string): Record<string, string> =>
  str
    .split(";")
    .map((v) => v.split("="))
    .reduce((acc, v) => {
      acc[decodeURIComponent(v[0]?.trim())] = decodeURIComponent(v[1].trim());
      return acc;
    }, {} as { [key: string]: string });

export const clearCookie = () => {
  const cookies = document.cookie.split(";");

  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i];
    const eqPos = cookie.indexOf("=");
    const name = eqPos > -1 ? cookie.substring(0, eqPos) : cookie;
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
  }
};

export const shareOnTwitter = (url: string, postText: string) => {
  const tweetUrl = encodeURIComponent(url);
  const tweetText = encodeURIComponent(postText);

  window.open(
    `https://twitter.com/intent/tweet?url=${tweetUrl}&text=${tweetText}`,
    "_blank"
  );
};

export const shareOnFacebook = (url: string, postText: string) => {
  const shareUrl = encodeURIComponent(url);
  const quoteText = encodeURIComponent(postText);

  window.open(
    `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${quoteText}`,
    "_blank"
  );
};

export const shareOnLinkedIn = (url: string, postText: string) => {
  const shareUrl = encodeURIComponent(url);
  const encodedSummary = encodeURIComponent(postText);

  window.open(
    `https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&summary=${encodedSummary}`,
    "_blank"
  );
};
