import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Mail,
} from "lucide-react";
import type { CaseStudyRecord } from "@/domain/case-study";
import { BrandLogo } from "@/shared/ui/BrandLogo";

interface CaseStudyClosingProps {
  study: CaseStudyRecord;
  prevStudy: CaseStudyRecord;
  nextStudy: CaseStudyRecord;
  prevArtwork: string;
  nextArtwork: string;
}

/**
 * Closing spread: final links, previous/next case studies and a quiet footer.
 */
export function CaseStudyClosing({
  study,
  prevStudy,
  nextStudy,
  prevArtwork,
  nextArtwork,
}: CaseStudyClosingProps) {
  return (
    <section className="study-closing">
      <div className="study-container">
        <div className="study-closing-top">
          <p className="study-kicker">
            <span aria-hidden="true">✓</span>
            <span>Selesai</span>
          </p>
          <h2>Sudah sampai di akhir.</h2>
          <p>
            Itu cerita lengkap {study.shortTitle}: dari masalah yang memicu
            pembangunannya, UI asli yang dipakai, alur kerja, sampai aturan
            teknis yang menjaga hasilnya tetap konsisten. Kalau ada bagian yang
            ingin kamu bedah lebih dalam, repo dan tautan proyeknya ada di bawah.
          </p>

          <div className="study-closing-actions">
            <a
              href={study.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="study-btn study-btn--primary"
            >
              <Github aria-hidden="true" />
              <span>{study.repoLabel}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            {study.secondaryLink ? (
              <a
                href={study.secondaryLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="study-btn study-btn--ghost"
              >
                <ArrowUpRight aria-hidden="true" />
                <span>{study.secondaryLink.label}</span>
              </a>
            ) : null}
            <Link href="/#contact" className="study-btn study-btn--quiet">
              <Mail aria-hidden="true" />
              <span>Ngobrol soal proyek</span>
            </Link>
            <Link href="/#projects" className="study-btn study-btn--quiet">
              <ArrowLeft aria-hidden="true" />
              <span>Balik ke daftar proyek</span>
            </Link>
          </div>
        </div>

        <nav className="study-adjacent" aria-label="Studi kasus lain">
          <Link href={`/projects/${prevStudy.slug}`} className="study-adjacent-card">
            <div className="study-adjacent-art" aria-hidden="true">
              {prevArtwork ? (
                <Image src={prevArtwork} alt="" fill sizes="180px" />
              ) : null}
            </div>
            <div>
              <span>
                <ArrowLeft aria-hidden="true" /> Sebelumnya · {prevStudy.index}
              </span>
              <strong>{prevStudy.title}</strong>
              <small>{prevStudy.category}</small>
            </div>
            <ArrowUpRight aria-hidden="true" />
          </Link>

          <Link href={`/projects/${nextStudy.slug}`} className="study-adjacent-card">
            <div className="study-adjacent-art" aria-hidden="true">
              {nextArtwork ? (
                <Image src={nextArtwork} alt="" fill sizes="180px" />
              ) : null}
            </div>
            <div>
              <span>
                Berikutnya · {nextStudy.index} <ArrowRight aria-hidden="true" />
              </span>
              <strong>{nextStudy.title}</strong>
              <small>{nextStudy.category}</small>
            </div>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>

        <footer className="study-footer">
          <div className="study-footer-brand">
            <BrandLogo size={28} decorative />
            <span>M. Vicky Mosafan · Product Engineer</span>
          </div>
          <Link href="/#projects">Semua studi kasus</Link>
        </footer>
      </div>
    </section>
  );
}
