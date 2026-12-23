// Shared between the opening and the hero, which draw on one canvas:
// gather 0 to 1 pulls the particles into the logo, home 0 to 1 moves the logo
// from the middle of the screen to its place in the hero. edge is how far down
// the dark sheet still reaches, so particles over it stay light.
export const stage = { gather: 1, home: 1, edge: -1 };
