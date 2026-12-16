/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font, Link, Image } from '@react-pdf/renderer';
import { 
  Language, 
  TRANSLATIONS, 
  PROFILE, 
  SKILLS, 
  EXPERIENCE_BASE, 
  EDUCATION_BASE, 
  LANGUAGES_DATA 
} from '../constants';
import profilePhoto from '../assets/images/profile.png';

// Register fonts to embed them in the PDF. This naturally increases the file size to at least 40-50KB (overcoming the 8KB limit of Stepstone) and provides a highly polished typography layout.
Font.register({
  family: 'IBM Plex Sans',
  fonts: [
    { src: 'https://cdn.jsdelivr.net/fontsource/fonts/ibm-plex-sans@latest/latin-400-normal.ttf', fontWeight: 400 },
    { src: 'https://cdn.jsdelivr.net/fontsource/fonts/ibm-plex-sans@latest/latin-700-normal.ttf', fontWeight: 700 },
    { src: 'https://cdn.jsdelivr.net/fontsource/fonts/ibm-plex-sans@latest/latin-400-italic.ttf', fontWeight: 400, fontStyle: 'italic' }
  ]
});

// ATS-friendly styling: Pure vertical single-column layouts with absolute linear parsing ease.
// No complex nested sidebars or floated grids, which can cause parsers to read lines out of order.
const styles = StyleSheet.create({
  page: {
    paddingTop: 24,
    paddingBottom: 30,
    paddingHorizontal: 28,
    fontSize: 8.5,
    color: '#1e293b', // slate-800
    fontFamily: 'IBM Plex Sans',
    lineHeight: 1.3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    borderBottomWidth: 1.5,
    borderBottomColor: '#0f172a', // deep navy accent
    paddingBottom: 6,
  },
  headerTextContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    flex: 1,
  },
  name: {
    fontSize: 17,
    lineHeight: 1.15,
    fontWeight: 'bold',
    color: '#0f172a',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  title: {
    fontSize: 9.5,
    lineHeight: 1.2,
    color: '#2563eb', // blue-600
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  contactContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginTop: 4,
    gap: 5,
    fontSize: 8,
    color: '#475569',
  },
  contactItem: {
    fontSize: 8,
  },
  bulletDivider: {
    color: '#cbd5e1',
  },
  contactLink: {
    color: '#2563eb',
    textDecoration: 'none',
  },
  photo: {
    width: 50,
    height: 62,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    marginLeft: 12,
  },
  section: {
    marginBottom: 7,
  },
  sectionTitle: {
    fontSize: 9.8,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    borderBottomColor: '#cbd5e1',
    borderBottomWidth: 1,
    marginBottom: 4.5,
    paddingBottom: 2,
    color: '#0f172a',
  },
  description: {
    fontSize: 8.2,
    lineHeight: 1.32,
    color: '#334155',
  },
  // Skill structures made extremely simple and parsable
  skillLine: {
    marginBottom: 2.5,
    fontSize: 8.2,
    lineHeight: 1.3,
  },
  skillLabel: {
    fontWeight: 'bold',
    color: '#0f172a',
  },
  skillText: {
    color: '#334155',
  },
  // Experience item structures
  expItem: {
    marginBottom: 5.5,
  },
  expHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 1.5,
  },
  expRole: {
    fontSize: 9.2,
    fontWeight: 'bold',
    color: '#0f172a',
    flex: 1,
    paddingRight: 8,
  },
  expPeriod: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#475569',
  },
  expSubHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    fontSize: 8.4,
    color: '#2563eb',
    marginBottom: 2,
  },
  expCompany: {
    fontWeight: 'bold',
    flex: 1,
    paddingRight: 8,
  },
  expLocation: {
    color: '#64748b',
    fontSize: 8,
  },
  bulletList: {
    marginTop: 1,
    marginLeft: 8,
  },
  bulletItem: {
    fontSize: 8,
    color: '#475569',
    marginBottom: 1.5,
    lineHeight: 1.28,
  },
  footer: {
    position: 'absolute',
    bottom: 12,
    left: 28,
    right: 28,
    textAlign: 'center',
    fontSize: 7,
    color: '#94a3b8',
    borderTopWidth: 0.5,
    borderTopColor: '#e2e8f0',
    paddingTop: 4,
  }
});

interface ResumePDFProps {
  lang: Language;
}

export const ResumePDF = ({ lang }: ResumePDFProps) => {
  const T = TRANSLATIONS[lang];
  const L = LANGUAGES_DATA[lang];

  // Helper elements to prevent duplication in layout
  const cleanUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* ATS-Optimized Header */}
        <View style={styles.header}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.name}>{PROFILE.name}</Text>
            <Text style={styles.title}>{T.profile.title}</Text>
            
            <View style={styles.contactContainer}>
              <Text style={styles.contactItem}>{T.profile.location}</Text>
              <Text style={styles.bulletDivider}>•</Text>
              
              <Link style={styles.contactLink} src={`mailto:${PROFILE.email}`}>
                <Text style={styles.contactItem}>{PROFILE.email}</Text>
              </Link>
              <Text style={styles.bulletDivider}>•</Text>
              
              <Link style={styles.contactLink} src={PROFILE.linkedin}>
                <Text style={styles.contactItem}>{cleanUrl(PROFILE.linkedin)}</Text>
              </Link>
              <Text style={styles.bulletDivider}>•</Text>
              
              <Link style={styles.contactLink} src={PROFILE.github}>
                <Text style={styles.contactItem}>{cleanUrl(PROFILE.github)}</Text>
              </Link>
            </View>
          </View>

          <Image style={styles.photo} src={profilePhoto} />
        </View>

        {/* Profile / Professional Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{T.sections.intro}</Text>
          <Text style={[styles.description, { marginBottom: 4 }]}>
            <Text style={styles.skillLabel}>{T.profile.profileLabel}: </Text>
            {T.profile.description}
          </Text>
          <Text style={styles.description}>
            <Text style={styles.skillLabel}>{T.profile.goalsLabel}: </Text>
            {T.profile.goals}
          </Text>
        </View>

        {/* Core & Technical Skills */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{T.sections.techProfile}</Text>
          
          <Text style={styles.skillLine}>
            <Text style={styles.skillLabel}>{T.skill_headers.core}: </Text>
            <Text style={styles.skillText}>{SKILLS.core.join(', ')}</Text>
          </Text>

          <Text style={styles.skillLine}>
            <Text style={styles.skillLabel}>{T.skill_headers.ai}: </Text>
            <Text style={styles.skillText}>{SKILLS.ai.join(', ')}</Text>
          </Text>
          
          <Text style={styles.skillLine}>
            <Text style={styles.skillLabel}>{T.skill_headers.mobile}: </Text>
            <Text style={styles.skillText}>{SKILLS.tech.join(', ')}</Text>
          </Text>

          <Text style={styles.skillLine}>
            <Text style={styles.skillLabel}>{T.languages}: </Text>
            <Text style={styles.skillText}>
              {L.map(item => `${item.lang} (${item.level})`).join(', ')}
            </Text>
          </Text>
        </View>

        {/* Current Qualification (Latest Highlighted Education) */}
        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>{T.sections.qualification}</Text>
          <View style={styles.expItem}>
            <View style={styles.expHeader}>
              <Text style={styles.expRole}>{lang === 'de' ? EDUCATION_BASE[0].degree_de : EDUCATION_BASE[0].degree_en}</Text>
              <Text style={styles.expPeriod}>{lang === 'de' ? EDUCATION_BASE[0].period : EDUCATION_BASE[0].period_en}</Text>
            </View>
            <View style={styles.expSubHeader}>
              <Text style={styles.expCompany}>{EDUCATION_BASE[0].institution}</Text>
              <Text style={styles.expLocation}>Berlin, {lang === 'de' ? 'Deutschland' : 'Germany'}</Text>
            </View>
            <View style={styles.bulletList}>
              {T.qual_items.map((item, i) => (
                <Text key={i} style={styles.bulletItem}>• {item}</Text>
              ))}
            </View>
          </View>
        </View>

        {/* Work Experience */}
        <View style={styles.section}>
          {EXPERIENCE_BASE.map((exp, idx) => (
            <View key={idx} style={styles.expItem} wrap={false}>
              {idx === 0 && (
                <Text style={styles.sectionTitle}>{T.sections.experience}</Text>
              )}
              <View style={styles.expHeader}>
                <Text style={styles.expRole}>{lang === 'de' ? exp.role_de : exp.role_en}</Text>
                <Text style={styles.expPeriod}>{lang === 'de' ? exp.period : exp.period_en}</Text>
              </View>
              <View style={styles.expSubHeader}>
                <Text style={styles.expCompany}>
                  {lang === 'de' ? ((exp as any).company_de || exp.company) : ((exp as any).company_en || exp.company)}
                </Text>
                <Text style={styles.expLocation}>{lang === 'de' ? exp.location_de : exp.location_en}</Text>
              </View>
              
              {exp.item_key && (
                <View style={styles.bulletList}>
                  {(T.exp_details as any)[exp.item_key].map((item: string, i: number) => (
                    <Text key={i} style={styles.bulletItem}>• {item}</Text>
                  ))}
                </View>
              )}
              {exp.key && (
                <View style={styles.bulletList}>
                  <Text style={styles.bulletItem}>• {(T.exp_details as any)[exp.key]}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Traditional Academic Education */}
        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>{T.sections.education}</Text>
          {EDUCATION_BASE.filter(e => !e.isQual).map((edu, idx) => (
            <View key={idx} style={{ marginBottom: 4 }} wrap={false}>
              <View style={styles.expHeader}>
                <Text style={{ fontSize: 8.8, fontWeight: 'bold', color: '#0f172a', flex: 1, paddingRight: 8 }}>
                  {lang === 'de' ? edu.degree_de : edu.degree_en}
                </Text>
                <Text style={styles.expPeriod}>{edu.period}</Text>
              </View>
              <Text style={{ fontSize: 8, color: '#2563eb', fontWeight: 'bold' }}>{edu.institution}</Text>
            </View>
          ))}
        </View>

        {/* Language & Integration Courses */}
        <View style={styles.section}>
          {T.language_courses.map((course, idx) => (
            <View key={idx} style={styles.expItem} wrap={false}>
              {idx === 0 && (
                <Text style={styles.sectionTitle}>{T.sections.languageCourses}</Text>
              )}
              <View style={styles.expHeader}>
                <Text style={styles.expRole}>{course.title}</Text>
                <Text style={styles.expPeriod}>{course.period}</Text>
              </View>
              <View style={styles.expSubHeader}>
                <Text style={styles.expCompany}>{course.institution}</Text>
              </View>
              <View style={styles.bulletList}>
                {course.items.map((item, i) => (
                  <Text key={i} style={styles.bulletItem}>• {item}</Text>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Further Training & Projects (Keyword Focus) */}
        <View style={styles.section}>
          <View style={styles.expItem} wrap={false}>
            <Text style={styles.sectionTitle}>{T.sections.keywordTrainingProjects}</Text>
            <View style={styles.expHeader}>
              <Text style={styles.expRole}>{T.keyword_training.title}</Text>
              <Text style={styles.expPeriod}>{T.keyword_training.period}</Text>
            </View>
            <View style={styles.expSubHeader}>
              <Text style={styles.expCompany}>{T.keyword_training.institution}</Text>
              <Text style={styles.expLocation}>{T.keyword_training.location}</Text>
            </View>
            <View style={styles.bulletList}>
              {T.keyword_training.items.map((item, idx) => (
                <Text key={idx} style={styles.bulletItem}>
                  • <Text style={styles.skillLabel}>{item.label}: </Text>
                  {item.text}
                </Text>
              ))}
            </View>
          </View>

          <View style={{ marginTop: 2 }}>
            <View style={styles.bulletList}>
              {T.projects.map((proj, idx) => (
                <View key={idx} style={{ marginBottom: 4 }} wrap={false}>
                  {idx === 0 && (
                    <Text style={{ fontSize: 8.8, fontWeight: 'bold', color: '#0f172a', marginBottom: 3, marginLeft: -8 }}>
                      {T.projects_header}:
                    </Text>
                  )}
                  <Text style={styles.bulletItem}>
                    • <Text style={styles.skillLabel}>{proj.name} ({proj.subtitle}): </Text>
                    {proj.description}{' '}
                    <Text style={styles.skillLabel}>GitHub: </Text>
                    <Link style={styles.contactLink} src={proj.githubUrl}>{proj.githubLabel}</Link>
                    {' | '}
                    <Text style={styles.skillLabel}>Demo: </Text>
                    <Link style={styles.contactLink} src={proj.demoUrl}>{proj.demoLabel}</Link>
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <Text style={styles.footer} fixed>
          {T.footer.replace('{url}', 'kanzatuwka.github.io')}
        </Text>
      </Page>
    </Document>
  );
};
