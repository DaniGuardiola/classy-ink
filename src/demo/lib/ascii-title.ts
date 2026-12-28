function trimLineBreaks(str: string): string {
  return str.replace(/^[\n]+|[\n]+$/g, "");
}

export const ASCII_TITLE: string = trimLineBreaks(`
 ██████ ██       █████  ███████ ███████ ██    ██     ██ ███    ██ ██   ██
██      ██      ██   ██ ██      ██       ██  ██      ██ ████   ██ ██  ██
██      ██      ███████ ███████ ███████   ████       ██ ██ ██  ██ █████
██      ██      ██   ██      ██      ██    ██        ██ ██  ██ ██ ██  ██
 ██████ ███████ ██   ██ ███████ ███████    ██        ██ ██   ████ ██   ██
`);
