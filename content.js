// Author-supplied turntable videos from E:/optica are grouped by filename prefix.
// Paper figures and quantitative results remain separate from the video assets.
window.CDI_CONTENT = {
  projectName: 'NerEID',
  title: 'Constraining phase ambiguity in sparse-view 3D coherent diffraction imaging',
  subtitle: 'One shared geometry. Phase regenerated at every update.',
  authors: 'Zhengzao Yu · Xiang Ji · Weilu Liu · Yaolong Fa · Shicheng Wei · Yuhao Wang · Wenbo Wan · Qiegen Liu',
  authorDetails: [{"name":"Zhengzao Yu","affiliation":"1","marker":"†"},{"name":"Xiang Ji","affiliation":"1","marker":"†"},{"name":"Weilu Liu","affiliation":"2","marker":""},{"name":"Yaolong Fa","affiliation":"1","marker":""},{"name":"Shicheng Wei","affiliation":"2","marker":""},{"name":"Yuhao Wang","affiliation":"1","marker":"*"},{"name":"Wenbo Wan","affiliation":"1","marker":"*"},{"name":"Qiegen Liu","affiliation":"1","marker":"*"}],
  abstract: "Phase retrieval in three-dimensional coherent diffraction imaging is ambiguous when far-field intensities are recorded at only a few orientations. On a voxel grid, local rearrangements of scattering density can leave every measured intensity pattern nearly unchanged, allowing even a distorted refractive-index distribution to fit the data. NerEID constrains these rearrangements by describing the object at all orientations with a single continuous density field built from anisotropic Gaussians. Starting from a learned shape prior, NerEID refines the positions, shapes and scattering weights of the Gaussians against the measured intensities. After each update, the analytical Fourier transform of the density gives the complex diffraction amplitude and hence the phase at each orientation. In tests without the shape prior, the Gaussian model reproduced a smaller fraction of the imposed random phase variation than a voxel grid. From three simulated diffraction views, NerEID produced more faithful renderings across viewing angles than joint phase-retrieval methods. In experiments on planar samples, it recovered boundaries and fine internal features that appeared blurred in conventional reconstructions. These results suggest that a continuous representation of scattering density could reduce the angular sampling needed for high-fidelity three-dimensional coherent diffraction microscopy, with potential applications in nanoscale optical metrology",
  methodFigure: 'assets/paper/figure-03.webp',
  methodCaption: 'Figure 3. NerEID workflow. A detached morphology proposal initializes shared anisotropic Gaussian geometry; intensity fidelity and geometric regularization refine the state across views.',
  comparisons: [
  {
    "media": {
      "hio": {
        "src": "assets/videos/example-03-hio.mp4",
        "poster": "assets/videos/example-03-hio.webp"
      },
      "hiodnn": {
        "src": "assets/videos/example-03-hiodnn.mp4",
        "poster": "assets/videos/example-03-hiodnn.webp"
      },
      "ddrm": {
        "src": "assets/videos/example-03-ddrm.mp4",
        "poster": "assets/videos/example-03-ddrm.webp"
      },
      "ours": {
        "src": "assets/videos/example-03-ours-display.mp4",
        "poster": "assets/videos/example-03-ours-display.webp"
      }
    }
  },
  {
    "media": {
      "hio": {
        "src": "assets/videos/example-02-hio.mp4",
        "poster": "assets/videos/example-02-hio.webp"
      },
      "hiodnn": {
        "src": "assets/videos/example-02-hiodnn.mp4",
        "poster": "assets/videos/example-02-hiodnn.webp"
      },
      "ddrm": {
        "src": "assets/videos/example-02-ddrm.mp4",
        "poster": "assets/videos/example-02-ddrm.webp"
      },
      "ours": {
        "src": "assets/videos/example-02-ours-display.mp4",
        "poster": "assets/videos/example-02-ours-display.webp"
      }
    }
  },
  {
    "media": {
      "hio": {
        "src": "assets/videos/example-01-hio.mp4",
        "poster": "assets/videos/example-01-hio.webp"
      },
      "hiodnn": {
        "src": "assets/videos/example-01-hiodnn.mp4",
        "poster": "assets/videos/example-01-hiodnn.webp"
      },
      "ddrm": {
        "src": "assets/videos/example-01-ddrm.mp4",
        "poster": "assets/videos/example-01-ddrm.webp"
      },
      "ours": {
        "src": "assets/videos/example-01-ours-display.mp4",
        "poster": "assets/videos/example-01-ours-display.webp"
      }
    }
  }
],
  showcase: [
  {
    "object_id": 8,
    "name": "T-LESS 08",
    "input": "assets/showcase/08-input.png",
    "prediction": "assets/showcase/08-silhouette.png",
    "video": "assets/showcase/08-turntable.mp4",
    "poster": "assets/showcase/08-poster.webp"
  },
  {
    "object_id": 17,
    "name": "T-LESS 17",
    "input": "assets/showcase/17-input.png",
    "prediction": "assets/showcase/17-silhouette.png",
    "video": "assets/showcase/17-turntable.mp4",
    "poster": "assets/showcase/17-poster.webp"
  },
  {
    "object_id": 12,
    "name": "T-LESS 12",
    "input": "assets/showcase/12-input.png",
    "prediction": "assets/showcase/12-silhouette.png",
    "video": "assets/showcase/12-turntable.mp4",
    "poster": "assets/showcase/12-poster.webp"
  },
  {
    "object_id": 1,
    "name": "T-LESS 01",
    "input": "assets/showcase/01-input.png",
    "prediction": "assets/showcase/01-silhouette.png",
    "video": "assets/showcase/01-turntable.mp4",
    "poster": "assets/showcase/01-poster.webp"
  },
  {
    "object_id": 25,
    "name": "T-LESS 25",
    "input": "assets/showcase/25-input.png",
    "prediction": "assets/showcase/25-silhouette.png",
    "video": "assets/showcase/25-turntable.mp4",
    "poster": "assets/showcase/25-poster.webp"
  },
  {
    "object_id": 30,
    "name": "T-LESS 30",
    "input": "assets/showcase/30-input.png",
    "prediction": "assets/showcase/30-silhouette.png",
    "video": "assets/showcase/30-turntable.mp4",
    "poster": "assets/showcase/30-poster.webp"
  }
]
};
