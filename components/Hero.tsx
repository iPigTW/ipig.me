import { useEffect, useState } from "react";
import { Anchor, Avatar, Box, Button, Group, Stack, Text, Title } from "@mantine/core";
import { FaChevronDown, FaGithub } from "react-icons/fa";
import { profile, roles, socials } from "../data/site";
import classes from "../styles/effects.module.css";

/** Types out each word in `words`, then deletes it and moves to the next. */
function useTypewriter(words: string[], typeMs = 70, deleteMs = 40, pauseMs = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex % words.length];
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    } else {
      timer = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteMs : typeMs
      );
    }

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words, typeMs, deleteMs, pauseMs]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(roles);

  return (
    <Box
      component="section"
      id="top"
      className={`${classes.hero} ${classes.gridOverlay}`}
      pt={{ base: 96, sm: 120 }}
      pb={{ base: 56, sm: 72 }}
    >
      <Stack align="center" gap={0} maw={620} mx="auto" ta="center">
        <Avatar src={profile.avatar} alt={profile.name} size={128} />

        <Title order={1} fz={{ base: 44, sm: 56 }} mt="xl">
          Hi, I&apos;m {profile.name}
        </Title>

        <Text fz="lg" mt={8}>
          I build <Text span fw={700} c="brand">{typed}</Text>
          <span className={classes.caret} aria-hidden />
        </Text>

        <Text c="dimmed" fz="md" mt="sm" maw={480}>
          {profile.tagline} — turning ideas into things people can actually use.
        </Text>

        <Group justify="center" mt="xl">
          <Button
            size="md"
            component="a"
            href="#projects"
            rightSection={<FaChevronDown size={12} />}
          >
            See my work
          </Button>
          <Button
            size="md"
            variant="outline"
            component="a"
            href="https://github.com/iPigTW"
            target="_blank"
            rel="noreferrer"
            leftSection={<FaGithub />}
          >
            GitHub
          </Button>
        </Group>

        <Group justify="center" gap="xs" mt="lg">
          {socials.map((social) => (
            <Anchor
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              c="dimmed"
              underline="never"
              p={8}
              style={{
                borderRadius: "50%",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                lineHeight: 0,
              }}
            >
              <social.icon size={17} />
            </Anchor>
          ))}
        </Group>

        <Anchor
          href="#about"
          c="dimmed"
          aria-label="Scroll to about"
          mt={40}
          className={classes.scrollHint}
          underline="never"
        >
          <FaChevronDown size={20} />
        </Anchor>
      </Stack>
    </Box>
  );
}
