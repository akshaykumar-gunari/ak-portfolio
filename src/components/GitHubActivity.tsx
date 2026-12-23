"use client";

import { GitHubCalendar } from "react-github-calendar";

const scale = ["var(--c0)", "var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)"];

export default function GitHubActivity() {
  return (
    <GitHubCalendar
      username="akshaykumar-gunari"
      theme={{ light: scale, dark: scale }}
      fontSize={14}
      blockSize={13}
      blockMargin={4}
      errorMessage="GitHub activity could not be loaded right now."
    />
  );
}
