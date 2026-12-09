---
# One paper on the Publications page. Every field is explained in README.md,
# under "Adding a publication".

title: "Corrupting Attention: Evasion-Based Adversarial Attacks on Encoder Attention in Detection Transformers"

# Sorts the list, newest first. Use the arXiv v1 or publication date.
date: 2026-08-07

venue: "Preprint"
year: 2026

# Square image shown to the left of the entry. A file in
# assets/images/publications/ (or a full URL). GIF, JPG, PNG, WebP, or an
# MP4/WebM that plays as a silent loop. Placeholder until the real one exists:
# change to e.g. "2026-corrupting-attention.gif".
image: "2026-attention_corruption_loop.mp4"

authors:
  - name: "Ridma Jayasundara"
  - name: "Shaheer Mohamed"
  - name: "Tharindu Fernando"
  - name: "Harshala Gammulle"
  - name: "Basura Fernando"
  - name: "Sanka Rasnayake"
  - name: "A V Subramanyam"
  - name: "Sridha Sridharan"
  - name: "Clinton Fookes"

summary: >-
  We introduce the first attack on detection transformers that directly
  optimises an encoder-attention objective under an imperceptible, bounded
  ℓ∞ perturbation, with no visible patch and no attacker-owned sink token.
  Driving the model's own attention toward a corrupted target collapses
  detection.

paper_url: "https://arxiv.org/pdf/2608.06674" 
code_url: ""
project_url: "https://parapet-research.github.io/attention-corruption-web/"

bibtex: |
  @article{jayasundara2026corrupting,
    title   = {Corrupting Attention: Evasion-Based Adversarial Attacks on Encoder Attention in Detection Transformers},
    author  = {Jayasundara, Ridma and Mohamed, Shaheer and Fernando, Tharindu and Gammulle, Harshala and Fernando, Basura and Rasnayake, Sanka and Subramanyam, A V and Sridharan, Sridha and Fookes, Clinton},
    journal = {arXiv preprint arXiv:2608.06674},
    year    = {2026}
  }
---
