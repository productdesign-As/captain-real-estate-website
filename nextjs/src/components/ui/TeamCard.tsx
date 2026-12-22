import { Reveal } from "@/components/motion/Reveal";
import type { TeamMember } from "@/types";
import { Photo } from "./Photo";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <Reveal as="article" className="person">
      <div className="person-top">
        <Photo src={member.photo} width={72} height={72} alt={member.photoAlt} />
        <div>
          <h3 className="serif">{member.name}</h3>
          <span className="role">{member.role}</span>
        </div>
      </div>
      <p>{member.bio}</p>
    </Reveal>
  );
}
