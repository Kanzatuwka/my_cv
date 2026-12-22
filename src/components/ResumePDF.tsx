/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font, Link, Image } from '@react-pdf/renderer';
import { 
  Language, 
  ResumeVariant,
  DEFAULT_VARIANT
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
  variant?: ResumeVariant;
}

export const ResumePDF = ({ lang, variant = DEFAULT_VARIANT }: ResumePDFProps) => {
  const T = variant.translations[lang];
  const P = variant.profile;
  const S = variant.localizedSkills?.[lang] ?? variant.skills;
  const EXP = variant.experience;
  const EDU = variant.education;
  const L = variant.languages[lang];
  const isComfortable = variant.pdfDensity === 'comfortable';

  const pageStyle = isComfortable
    ? [styles.page, { paddingTop: 32, paddingBottom: 38, paddingHorizontal: 34, fontSize: 9.2, lineHeight: 1.4 }]
    : styles.page;
  const headerStyle = isComfortable
    ? [styles.header, { marginBottom: 14, paddingBottom: 10 }]
    : styles.header;
  const photoStyle = isComfortable
    ? [styles.photo, { width: 58, height: 72 }]
    : styles.photo;
  const sectionStyle = isComfortable
    ? [styles.section, { marginBottom: 13 }]
    : styles.section;
  const sectionTitleStyle = isComfortable
    ? [styles.sectionTitle, { fontSize: 10.5, marginBottom: 7, paddingBottom: 3 }]
    : styles.sectionTitle;
  const descStyle = isComfortable
    ? [styles.description, { fontSize: 9, lineHeight: 1.42 }]
    : styles.description;
  const skillLineStyle = isComfortable
    ? [styles.skillLine, { fontSize: 8.9, lineHeight: 1.38, marginBottom: 4.5 }]
    : styles.skillLine;
  const expItemStyle = isComfortable
    ? [styles.expItem, { marginBottom: 11 }]
    : styles.expItem;
  const expRoleStyle = isComfortable
    ? [styles.expRole, { fontSize: 10 }]
    : styles.expRole;
  const expSubHeaderStyle = isComfortable
    ? [styles.expSubHeader, { fontSize: 9, marginBottom: 4 }]
    : styles.expSubHeader;
  const bulletItemStyle = isComfortable
    ? [styles.bulletItem, { fontSize: 8.8, lineHeight: 1.38, marginBottom: 3 }]
    : styles.bulletItem;
  const eduItemStyle = isComfortable
    ? { marginBottom: 8 }
    : { marginBottom: 4 };
  const eduDegreeStyle = isComfortable
    ? { fontSize: 9.5, fontWeight: 'bold' as const, color: '#0f172a', flex: 1, paddingRight: 8 }
    : { fontSize: 8.8, fontWeight: 'bold' as const, color: '#0f172a', flex: 1, paddingRight: 8 };
  const eduInstStyle = isComfortable
    ? { fontSize: 8.6, color: '#2563eb', fontWeight: 'bold' as const }
    : { fontSize: 8, color: '#2563eb', fontWeight: 'bold' as const };
  const footerStyle = isComfortable
    ? [styles.footer, { left: 34, right: 34, bottom: 16 }]
    : styles.footer;

  // Helper elements to prevent duplication in layout
  const cleanUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

  return (
    <Document>
      <Page size="A4" style={pageStyle}>
        {/* ATS-Optimized Header */}
        <View style={headerStyle}>
          <View style={styles.headerTextContainer}>
            <Text style={isComfortable ? [styles.name, { fontSize: 19, marginBottom: 4 }] : styles.name}>{P.name}</Text>
            <Text style={isComfortable ? [styles.title, { fontSize: 10.2 }] : styles.title}>{T.profile.title}</Text>
            
            <View style={isComfortable ? [styles.contactContainer, { marginTop: 6, fontSize: 8.5 }] : styles.contactContainer}>
              <Text style={isComfortable ? [styles.contactItem, { fontSize: 8.5 }] : styles.contactItem}>{T.profile.location}</Text>
              <Text style={styles.bulletDivider}>•</Text>
              
              <Link style={styles.contactLink} src={`mailto:${P.email}`}>
                <Text style={isComfortable ? [styles.contactItem, { fontSize: 8.5 }] : styles.contactItem}>{P.email}</Text>
              </Link>
              <Text style={styles.bulletDivider}>•</Text>
              
              <Link style={styles.contactLink} src={P.linkedin}>
                <Text style={isComfortable ? [styles.contactItem, { fontSize: 8.5 }] : styles.contactItem}>{cleanUrl(P.linkedin)}</Text>
              </Link>
              <Text style={styles.bulletDivider}>•</Text>
              
              <Link style={styles.contactLink} src={P.github}>
                <Text style={isComfortable ? [styles.contactItem, { fontSize: 8.5 }] : styles.contactItem}>{cleanUrl(P.github)}</Text>
              </Link>
            </View>
          </View>

          <Image style={photoStyle} src={profilePhoto} />
        </View>

        {/* Profile / Professional Summary */}
        <View style={sectionStyle}>
          <Text style={sectionTitleStyle}>{T.sections.intro}</Text>
          <Text style={[descStyle, { marginBottom: isComfortable ? 6 : 4 }]}>
            <Text style={styles.skillLabel}>{T.profile.profileLabel}: </Text>
            {T.profile.description}
          </Text>
          <Text style={descStyle}>
            <Text style={styles.skillLabel}>{T.profile.goalsLabel}: </Text>
            {T.profile.goals}
          </Text>
        </View>

        {/* Core & Technical Skills */}
        <View style={sectionStyle}>
          <Text style={sectionTitleStyle}>{T.sections.techProfile}</Text>
          
          {(variant.skillOrder ?? ['core', 'ai', 'mobile']).map((key) => {
            const label = T.skill_headers[key];
            const values = key === 'mobile' ? S.tech : S[key];
            return (
              <Text key={key} style={skillLineStyle}>
                <Text style={styles.skillLabel}>{label}: </Text>
                <Text style={styles.skillText}>{values.join(', ')}</Text>
              </Text>
            );
          })}

          <Text style={skillLineStyle}>
            <Text style={styles.skillLabel}>{T.languages}: </Text>
            <Text style={styles.skillText}>
              {L.map(item => `${item.lang} (${item.level})`).join(', ')}
            </Text>
          </Text>
        </View>

        {/* Current Qualification (Latest Highlighted Education) */}
        {!variant.hideQualificationSection && EDU[0] && (
          <View style={styles.section} wrap={false}>
            <Text style={styles.sectionTitle}>{T.sections.qualification}</Text>
            <View style={styles.expItem}>
              <View style={styles.expHeader}>
                <Text style={styles.expRole}>{lang === 'de' ? EDU[0].degree_de : EDU[0].degree_en}</Text>
                <Text style={styles.expPeriod}>{lang === 'de' ? EDU[0].period : EDU[0].period_en}</Text>
              </View>
              <View style={styles.expSubHeader}>
                <Text style={styles.expCompany}>{EDU[0].institution}</Text>
                <Text style={styles.expLocation}>Berlin, {lang === 'de' ? 'Deutschland' : 'Germany'}</Text>
              </View>
              <View style={styles.bulletList}>
                {T.qual_items.map((item, i) => (
                  <Text key={i} style={styles.bulletItem}>• {item}</Text>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* Work Experience */}
        <View style={sectionStyle}>
          {EXP.map((exp, idx) => (
            <View key={idx} style={expItemStyle} wrap={false}>
              {idx === 0 && (
                <Text style={sectionTitleStyle}>{T.sections.experience}</Text>
              )}
              <View style={styles.expHeader}>
                <Text style={expRoleStyle}>{lang === 'de' ? exp.role_de : exp.role_en}</Text>
                <Text style={isComfortable ? [styles.expPeriod, { fontSize: 8.6 }] : styles.expPeriod}>{lang === 'de' ? exp.period : exp.period_en}</Text>
              </View>
              <View style={expSubHeaderStyle}>
                <Text style={styles.expCompany}>
                  {lang === 'de' ? (exp.company_de || exp.company) : (exp.company_en || exp.company)}
                </Text>
                <Text style={isComfortable ? [styles.expLocation, { fontSize: 8.5 }] : styles.expLocation}>{lang === 'de' ? exp.location_de : exp.location_en}</Text>
              </View>
              
              {exp.item_key && (
                <View style={styles.bulletList}>
                  {(T.exp_details as any)[exp.item_key].map((item: string, i: number) => (
                    <Text key={i} style={bulletItemStyle}>• {item}</Text>
                  ))}
                </View>
              )}
              {exp.key && (
                <View style={styles.bulletList}>
                  <Text style={bulletItemStyle}>• {(T.exp_details as any)[exp.key]}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Traditional Academic Education */}
        <View style={sectionStyle} wrap={false}>
          <Text style={sectionTitleStyle}>{T.sections.education}</Text>
          {EDU.filter(e => !e.isQual).map((edu, idx) => (
            <View key={idx} style={eduItemStyle} wrap={false}>
              <View style={styles.expHeader}>
                <Text style={eduDegreeStyle}>
                  {lang === 'de' ? edu.degree_de : edu.degree_en}
                </Text>
                <Text style={isComfortable ? [styles.expPeriod, { fontSize: 8.6 }] : styles.expPeriod}>{edu.period}</Text>
              </View>
              <Text style={eduInstStyle}>{edu.institution}</Text>
            </View>
          ))}
        </View>

        {/* Language & Integration Courses */}
        <View style={sectionStyle}>
          {T.language_courses.map((course, idx) => (
            <View key={idx} style={expItemStyle} wrap={false}>
              {idx === 0 && (
                <Text style={sectionTitleStyle}>{T.sections.languageCourses}</Text>
              )}
              <View style={styles.expHeader}>
                <Text style={expRoleStyle}>{course.title}</Text>
                <Text style={isComfortable ? [styles.expPeriod, { fontSize: 8.6 }] : styles.expPeriod}>{course.period}</Text>
              </View>
              <View style={expSubHeaderStyle}>
                <Text style={styles.expCompany}>{course.institution}</Text>
              </View>
              {course.items.length > 0 && (
                <View style={styles.bulletList}>
                  {course.items.map((item, i) => (
                    <Text key={i} style={bulletItemStyle}>• {item}</Text>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Further Training & Projects (Keyword Focus) */}
        {!variant.hideProjectsSection && (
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
        )}

        <Text style={footerStyle} fixed>
          {T.footer.replace('{url}', 'kanzatuwka.github.io')}
        </Text>
      </Page>
    </Document>
  );
};
