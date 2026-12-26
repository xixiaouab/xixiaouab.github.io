# ReaLVR project website

Static project page for GitHub Pages. No build or third-party JavaScript dependencies.

Public location: https://xixiaouab.github.io/projects/ReaLVR/

## Update resource links

Edit `links.js` to update the `paper` and `code` HTTPS URLs. These are the two external resource buttons shown on the project page.

## Preview

Run `python3 -m http.server 8765` in this folder and open http://localhost:8765/.

## Design

Neutral black-and-white page layout with dark resource pills. The Amazon logo keeps its original colors. The title icon and favicon use the original blue-and-white robot holding a magnifying glass from the paper's main figure. Author links retain the reference page’s blue. Original scientific figures keep their native colors.

## Assets

- `evidence-credit.svg`: self-contained, chaptered animation with subtitles, pause/play, replay, seeking, and reduced motion support. Playback starts when the animation is visible and pauses when it leaves the screen.
- Animation labels and subtitles use Comic Sans MS vector outlines, so their appearance does not depend on fonts installed in the visitor’s browser.
- `evidence-credit.gif`: downloadable version of the same animation timeline.
- The animation reuses the original image, robot, token palette, and method artwork from slide 8. It follows image patches and question words into tokens, model input, latent rollout, paired answer readouts, differential credit, and visual supervision, then returns to the full original figure. Scenes settle long enough to read their subtitles. Every latent position retains a uniform baseline weight; highlighted positions receive stronger supervision.
- `evidence-credit-still.svg` opens the complete original figure. Pause/play and reduced motion are supported.
- Paper figures are taken from the author's ReaLVR manuscript.
- The animation is a conceptual schematic, not a measured attention trace.

Content corresponds to the 41-page arXiv manuscript preview dated September 25, 2026. Selected result rows retain the paper's numerical values. The 235B model is evaluated on three tasks only.

## Citation

```bibtex
@inproceedings{xiao2026realvr,
  title={Rethinking Latent Visual Reasoning: Grounding Latent Reasoning in Visual Evidence},
  author={Xiao, Xi and Zhao, Tianchen and Kim, Youngeun and Li, Zhuowei and Xu, Linghan and Wu, Jiaye and Zhang, Zheng and Xu, Xiang and Chen, Xuanbai and Tejani, Farhan and Zablocki, Jakub and Xu, Julia and Xing, Yifan},
  booktitle={The International Conference on Learning Representations},
  year={2027},
  eprint={2609.34563},
  archivePrefix={arXiv},
  primaryClass={cs.CV},
  url={https://arxiv.org/abs/2609.34563},
  note={Accepted at ICLR 2027}
}
```
