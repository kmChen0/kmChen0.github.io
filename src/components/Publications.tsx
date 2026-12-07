"use client";

import { motion } from "framer-motion";
import { ExternalLink, FileText, FileDown } from "lucide-react";
import styles from "./Publications.module.css";

const publications = [
  {
    title: "Reference Models for Convex Multiobjective Optimization",
    authors: "Y. Chen, K. Chen, and E. H. Fukuda",
    venue: "Submitted",
    year: "2026",
    type: "Manuscript"
  },
  {
    title: "Dual-Inertial Bregman Methods with Energy-Based Safeguarding",
    authors: "K. Chen",
    venue: "Submitted",
    year: "2026",
    accessLink: "https://arxiv.org/abs/2610.20420",
    accessLabel: "arXiv:2610.20420",
    type: "Preprint"
  },
  {
    title: "A Bregman inertial iteratively regularized extragradient method for bilevel variational inequality problems",
    authors: "K. Chen, A. Hori and E. H. Fukuda",
    venue: "Submitted",
    year: "2026",
    accessLink: "http://arxiv.org/abs/2609.30898",
    accessLabel: "arXiv:2609.30898",
    type: "Preprint"
  },
  {
    title: "Open-Loop Riemannian Frank--Wolfe: Fast Rates under Error Bounds and Scaling Inequalities",
    authors: "K. Chen",
    venue: "Submitted",
    year: "2026",
    accessLink: "https://arxiv.org/abs/2608.21598",
    accessLabel: "arXiv:2608.21598",
    type: "Preprint"
  },
  {
    title: "A proximal gradient framework for composite multiobjective optimization on Riemannian manifolds",
    authors: "K. Chen",
    venue: "Submitted",
    year: "2026",
    accessLink: "https://arxiv.org/abs/2605.16731",
    accessLabel: "arXiv:2605.16731",
    type: "Preprint"
  },
  {
    title: "Riemannian conditional gradient methods for composite optimization problems",
    authors: "K. Chen, E. H. Fukuda",
    venue: "Computational and Applied Mathematics, 45:151",
    year: "2026",
    doi: "10.1007/s40314-025-03496-1",
    doiLink: "https://doi.org/10.1007/s40314-025-03496-1",
    accessLink: "https://rdcu.be/eVfi4",
    type: "Peer-reviewed"
  },
  {
    title: "An inertial iteratively regularized extragradient method for bilevel variational inequality problems",
    authors: "M. M. Alves, K. Chen, E. H. Fukuda",
    venue: "Submitted",
    year: "2025",
    accessLink: "https://arxiv.org/abs/2507.16640",
    accessLabel: "arXiv:2507.16640",
    type: "Preprint"
  },
  {
    title: "Nonlinear conjugate gradient method for vector optimization on Riemannian manifolds with retraction and vector transport",
    authors: "K. Chen, E. H. Fukuda, and H. Sato",
    venue: "Applied Mathematics and Computation, vol. 486, p. 129001",
    year: "2025",
    doi: "10.1016/j.amc.2024.129001",
    doiLink: "https://www.sciencedirect.com/science/article/pii/S0096300324004624",
    type: "Peer-reviewed"
  },
  {
    title: "A proximal gradient method with Bregman distance in multi-objective optimization",
    authors: "K. Chen, E. H. Fukuda and N. Yamashita",
    venue: "Pacific Journal of Optimization. 20(4): 809-826",
    year: "2024",
    doi: "10.61208/pjo-2024-012",
    doiLink: "https://doi.org/10.61208/pjo-2024-012",
    accessLink: "http://yokohamapublishers.jp/online2/oppjo/vol20/p809.html",
    type: "Peer-reviewed"
  }
];

export function Publications() {
  const peerReviewed = publications.filter(
    p => p.type === "Peer-reviewed"
  );

  const workingPapers = publications.filter(
    p => p.type === "Preprint" || p.type === "Manuscript"
  );

  return (
    <section id="publications" className="section">
      <div className="container">
        <h2 className="section-title">Publications</h2>

        <p className={styles.scholarLink}>
          A complete list of publications is available on my{" "}
          <a
            href="https://scholar.google.com/citations?user=czYKM04AAAAJ&hl=EN"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gradient"
          >
            Google Scholar profile
          </a>.
        </p>

        <h3 className={styles.categoryTitle}>
          Journal Publications{" "}
          <span className={styles.countBadge}>
            ({peerReviewed.length})
          </span>
        </h3>

        <div className={styles.pubList}>
          {peerReviewed.map((pub, index) => (
            <motion.div
              key={index}
              className={styles.pubCard}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
              }}
            >
              <div className={styles.pubHeader}>
                <span className={styles.pubType}>
                  {pub.type}
                </span>

                <span className={styles.pubYear}>
                  {pub.year}
                </span>
              </div>

              <h3 className={styles.pubTitle}>
                {pub.title}
              </h3>

              <p className={styles.pubAuthors}>
                {pub.authors}
              </p>

              <p className={styles.pubVenue}>
                {pub.venue}
              </p>

              <div className={styles.pubLinks}>
                {pub.doiLink && (
                  <a
                    href={pub.doiLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkButton}
                  >
                    <FileText size={14} />
                    DOI: {pub.doi}
                  </a>
                )}

                {pub.accessLink && (
                  <a
                    href={pub.accessLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkButton}
                  >
                    <ExternalLink size={14} />
                    {pub.accessLabel || "Access"}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <h3 className={styles.categoryTitle}>
          Preprints / Working Papers{" "}
          <span className={styles.countBadge}>
            ({workingPapers.length})
          </span>
        </h3>

        <div className={styles.pubList}>
          {workingPapers.map((pub, index) => (
            <motion.div
              key={`preprint-${index}`}
              className={styles.pubCard}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
              }}
            >
              <div className={styles.pubHeader}>
                <span className={styles.pubType}>
                  {pub.type}
                </span>

                <span className={styles.pubYear}>
                  {pub.year}
                </span>
              </div>

              <h3 className={styles.pubTitle}>
                {pub.title}
              </h3>

              <p className={styles.pubAuthors}>
                {pub.authors}
              </p>

              <p className={styles.pubVenue}>
                {pub.venue}
              </p>

              <div className={styles.pubLinks}>
                {pub.doiLink && (
                  <a
                    href={pub.doiLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkButton}
                  >
                    <FileText size={14} />
                    DOI: {pub.doi}
                  </a>
                )}

                {pub.accessLink && (
                  <a
                    href={pub.accessLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkButton}
                  >
                    <ExternalLink size={14} />
                    {pub.accessLabel || "Access"}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
