import { Box, Container, Text, Title } from "@mantine/core";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
};

/** Consistent layout for every page section: numbered eyebrow + heading. */
export function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <Box component="section" id={id} py={{ base: 56, sm: 84 }}>
      <Container size="md" px="md">
        <Reveal>
          <Text
            tt="uppercase"
            fw={700}
            fz="xs"
            c="brand.4"
            style={{ letterSpacing: "0.14em" }}
          >
            {eyebrow}
          </Text>
          <Title order={2} mt={4} mb={{ base: "lg", sm: 28 }}>
            {title}
          </Title>
        </Reveal>
        {children}
      </Container>
    </Box>
  );
}
