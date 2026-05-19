declare module 'cubejs' {
  interface CubeInstance {
    solve: () => string;
  }

  interface CubeStatic {
    initSolver: () => void;
    fromString: (faceString: string) => CubeInstance;
  }

  const Cube: CubeStatic;
  export default Cube;
}
