import Image from "next/image";
import { team } from "@/app/data/about";
import SectionHeading from "../../SectionHeading/SectionHeading";
import Reveal from "../../Reveal/Reveal";
import styles from "./AboutTeam.module.scss";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export default function AboutTeam() {
  return (
    <section className={styles.team}>
      <Reveal>
        <SectionHeading label="The team" title="People behind Cala Mira" />
      </Reveal>

      <div className={styles.grid}>
        {team.map((member, i) => (
          <Reveal key={member.name} delay={i * 0.12} className={styles.member}>
            <div className={styles.photo}>
              {member.image ? (
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 900px) 50vw, 25vw"
                  className={styles.image}
                />
              ) : (
                <span className={styles.initials}>{initials(member.name)}</span>
              )}
            </div>
            <h3 className={styles.name}>{member.name}</h3>
            <p className={styles.role}>{member.role}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
