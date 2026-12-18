import React from "react";
import { Avatar, Grid, Link, Stack } from "@mui/joy";
import Digi from "../assets/Digi.jpg";
import MoneyMatch from "../assets/MoneyMatch.png";
import Arkema from "../assets/Arkema.png";
import Dell from "../assets/Dell_Logo.png";

const experiences = [
  {
    company: "Arkema",
    logo: Arkema,
    initials: "A",
    position: "Full Stack Engineer",
    duration: "December 2026 - Present",
    note: "Global Specialty Materials and Chemicals Group",
    link: "https://www.arkema.com/",
  },
  {
    company: "Dell Technologies",
    logo: Dell,
    initials: "D",
    position: "Software Engineer 2 & ITDP Malaysia Branding Lead",
    duration: "March 2024 - August 2026",
    note: "Global Tech Leader in Digital Transformation",
    link: "https://www.dell.com/",
    roles: [
      {
        position: "Software Engineer 2 & ITDP Malaysia Branding Lead",
        duration: "2025 - August 2026",
      },
      {
        position: "Software Engineer 1 & ITDP Malaysia Branding Co-Lead",
        duration: "March 2024 - 2025",
      },
    ],
  },
  {
    company: "Digi Telecommunications",
    logo: Digi,
    initials: "DG",
    position: "Associate Software Engineer Intern",
    duration: "July - December 2022",
    note: "Telecommunications Provider | Merged with Celcom to form CelcomDigi",
    link: "https://www.celcomdigi.com/",
  },
  {
    company: "MoneyMatch",
    logo: MoneyMatch,
    initials: "MM",
    position: "Software Engineering Intern - Backend",
    duration: "June - September 2023",
    note: "Digital Remittance and Cross-border Payments Provider",
    link: "https://www.moneymatch.co/",
  },
];

const Experience = () => {
  return (
    <React.Fragment>
      <h2>Experience</h2>
      <p style={{ color: "gray" }}>
        Based in Malaysia. More details in my{" "}
        <Link
          href="https://www.linkedin.com/in/izzathafizuddinazmi/"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            color: "gray",
            fontFamily: "inherit",
            fontSize: "inherit",
          }}
        >
          LinkedIn.
        </Link>
      </p>
      <br />

      {experiences.map((exp, idx) => (
        <Grid
          key={idx}
          container
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ marginBottom: 3, py: 1.5 }}
        >
          <Grid xs={12} sm={6}>
            <a
              href={exp.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: "none",
                color: "inherit",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <Stack
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
                spacing={1}
              >
                <Avatar
                  alt={exp.company}
                  src={exp.logo}
                  size={exp.company === "FTM Tech" ? "md" : "sm"}
                  sx={
                    exp.company === "Arkema"
                      ? { "& img": { objectFit: "contain", padding: "3px" } }
                      : undefined
                  }
                >
                  {exp.initials}
                </Avatar>
                <Stack justifyContent="flex-start" spacing={0.5}>
                  <h4 style={{ margin: 0 }}>{exp.company}</h4>
                  {exp.note && (
                    <p
                      style={{
                        color: "gray",
                        fontSize: 10,
                        fontStyle: "italic",
                        margin: 0,
                      }}
                    >
                      {exp.note}
                    </p>
                  )}
                </Stack>
              </Stack>
            </a>
          </Grid>
          <Grid
            xs={12}
            sm={6}
            display="flex"
            justifyContent={{ xs: "flex-start", sm: "flex-end" }}
            alignItems="center"
          >
            <h5 style={{ color: "gray" }}>{exp.duration}</h5>
          </Grid>
          <Grid xs={12}>
            {"roles" in exp && exp.roles ? (
              <div style={{ position: "relative", marginTop: 12, paddingLeft: 14 }}>
                <div
                  style={{
                    position: "absolute",
                    left: 7,
                    top: 7,
                    bottom: 2,
                    width: 1,
                    background: "#b8b8b8",
                  }}
                />
                {exp.roles.map((role, roleIdx) => (
                  <div
                    key={role.position}
                    style={{
                      position: "relative",
                      marginBottom: roleIdx === exp.roles.length - 1 ? 0 : 10,
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: -12,
                        top: 3,
                        width: 11,
                        height: 11,
                        borderRadius: "50%",
                        background: "#616161",
                        border: "2px solid #EEEEEE",
                        boxSizing: "border-box",
                      }}
                    />
                    <h5 style={{ color: "dimgray", margin: 0 }}>{role.position}</h5>
                    <p style={{ color: "gray", fontSize: 10, margin: "2px 0 0" }}>
                      {role.duration}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <h5 style={{ color: "dimgray", marginTop: 2 }}>{exp.position}</h5>
            )}
          </Grid>
        </Grid>
      ))}
    </React.Fragment>
  );
};

export default Experience;
