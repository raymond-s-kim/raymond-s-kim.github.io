// The Sandia Hand model uses only STL meshes, so Collada support is not bundled.
export class ColladaLoader {
  constructor(manager) { this.manager = manager; }
  load(url, onLoad, onProgress, onError) { if (onError) onError(new Error('Collada is not bundled')); }
}
