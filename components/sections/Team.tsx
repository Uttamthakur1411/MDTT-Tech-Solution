"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface TeamMember {
  name: string;
  role: string;
  label: string;
  introduction: string;
  image: string;
  imageAlt: string;
  variant: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Mamta Chaudhary",
    role: "Founder — MDTT IT Solution & Student Support",
    label: "Student Well-being & Support",
    introduction:
      "With 22+ years in education and organizational leadership, Mamta champions student well-being and guides MDTT's growth with a focus on supportive, practical learning.",
    image: "/images/leadership/mamta-chaudhary.png",
    imageAlt:
      "Mamta Chaudhary, Founder of MDTT IT Solution and student support lead",
    variant: "leadership-card-mamta",
  },
  {
    name: "Er. Amit Yadav",
    role: "DevOps, Backend & AI/ML Engineer",
    label: "Backend · DevOps · AI/ML",
    introduction:
      "Amit brings 8+ years in backend and DevOps engineering, with experience applying AI/ML to build dependable services and scalable systems.",
    image: "/images/leadership/er-amit-yadav.png",
    imageAlt: "Er. Amit Yadav, DevOps, Backend and AI/ML Engineer",
    variant: "leadership-card-amit",
  },
  {
    name: "Er. Ajit Verma",
    role: "Director, Lead Developer & Operations Head",
    label: "Director · Technology · Operations",
    introduction:
      "With 3+ years in software development and operations, Ajit coordinates technical delivery and helps keep projects and day-to-day execution on track.",
    image: "/images/leadership/er-ajit-verma.png",
    imageAlt:
      "Er. Ajit Verma, Director, Lead Developer and Operations Head",
    variant: "leadership-card-ajit",
  },
  {
    name: "Uttam Thakur",
    role: "Lead Full-Stack Developer & Web Architect",
    label: "Full-Stack · Web Architecture",
    introduction:
      "A full-stack developer and web architect with 2+ years of experience, Uttam builds products across the front and back end with an emphasis on reliable performance.",
    image: "/images/leadership/uttam-thakur-profile.png",
    imageAlt: "Uttam Thakur, Lead Full-Stack Developer and Web Architect",
    variant: "leadership-card-uttam",
  },
];

export default function Team() {
  return (
    <section id="team" className="leadership-section">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="leadership-header"
        >
          <div className="min-w-0">
            <p className="leadership-eyebrow">Leadership & Core Team</p>
            <h2 className="section-title">
              Guidance, technology, and room to grow.
            </h2>
          </div>
          <p className="leadership-aside">
            Meet the people supporting student well-being, practical learning,
            and career preparation at MDTT.
          </p>
        </motion.div>

        <div className="leadership-team-grid">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className={`leadership-card ${member.variant}`}
            >
              <div className="leadership-portrait">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="185px"
                />
                <span className="portrait-label">{member.label}</span>
              </div>
              <div className="leadership-content">
                <p className="leadership-kicker">{member.label}</p>
                <h3>{member.name}</h3>
                <p className="leadership-role">{member.role}</p>
                <p className="leadership-intro">{member.introduction}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
