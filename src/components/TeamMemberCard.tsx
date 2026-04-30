import { cx } from "@/lib/cx";
import { Grid } from "./primitives/Grid";
import { Stack } from "./primitives/Stack";
import { Heading } from "./Heading";
import { TeamPortrait } from "./TeamPortrait";
import { Reveal } from "./Reveal";
import type { TeamMember } from "@/data/team";

/**
 * Spread editorial de un integrante del equipo.
 * Layout alternado por índice — coherente con PropertyCard.
 */
export function TeamMemberCard({
  member,
  index,
}: {
  member: TeamMember;
  index: number;
}) {
  const reversed = index % 2 === 1;

  return (
    <li className="border-b border-ash py-(--spacing-section-tight) first:pt-0">
      <Grid className="items-start gap-y-10">
        <Reveal
          className={cx(
            "col-span-12 lg:col-span-5",
            reversed ? "lg:col-start-8 lg:row-start-1" : "lg:col-start-1",
          )}
        >
          <TeamPortrait member={member} />
        </Reveal>

        <Reveal
          delay={120}
          className={cx(
            "col-span-12 lg:col-span-6",
            reversed ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-7",
          )}
        >
          <p className="section-number">
            § {member.number} · {member.role}
          </p>

          <Heading as="h2" size="display-sm" className="mt-4">
            {member.name}
          </Heading>

          {member.nickname && (
            <p className="mt-2 font-display italic text-lead text-terracotta">
              &ldquo;{member.nickname}&rdquo;
            </p>
          )}

          <Stack
            gap="md"
            className="mt-(--spacing-block) max-w-prose text-body-lg text-ink/85"
          >
            {member.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Stack>
        </Reveal>
      </Grid>
    </li>
  );
}
