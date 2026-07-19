"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight, BookIcon } from "./icons";
import { students } from "./student-data";

export function PortalPreview() {
  const [studentIndex, setStudentIndex] = useState(0);
  const student = students[studentIndex];

  useEffect(() => {
    const timer = window.setInterval(
      () => setStudentIndex((current) => (current + 1) % students.length),
      5200,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="portal-stage" id="portal" aria-label="Animated student portal preview">
      <div className="orb orb-one" /><div className="orb orb-two" />
      <div className="portal-card">
        <div className="student-view" key={student.name}>
          <div className="portal-topbar">
            <div className="mini-brand"><span>S</span></div>
            <div className="user-pill"><span>{student.initials}</span><b>{student.name}</b><i /></div>
          </div>
          <div className="dashboard-head">
            <div><small>{student.date}</small><h2>Good morning, {student.name} <span>✦</span></h2></div>
            <button aria-label="Notifications">
              <svg viewBox="0 0 24 24" fill="none"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
          <div className="dashboard-grid">
            <div className="schedule-card">
              <div className="card-label"><span>Today&apos;s schedule</span><b>{student.classes.length} classes</b></div>
              {student.classes.map((item, index) => (
                <div className={`class-item ${index === 0 ? "active-class" : index === 2 ? "muted-class" : ""}`} key={item[2]}>
                  <time>{item[0]}<small>{item[1]}</small></time><i />
                  <div><b>{item[2]}</b><span>{item[3]}</span></div><span className="class-arrow">↗</span>
                </div>
              ))}
            </div>
            <div className="progress-card">
              <div className="progress-top"><BookIcon /><span>Semester progress</span></div>
              <div className="score-ring" style={{ "--score": `${student.progress}%` } as CSSProperties}>
                <div><strong>{student.progress}</strong><span>%</span><small>ON TRACK</small></div>
              </div>
              <div className="progress-footer"><span><i />Attendance</span><b>{student.attendance}%</b></div>
            </div>
          </div>
          <div className="quick-row">
            <div><span className="quick-icon">✓</span><p><b>2 assignments</b><small>Due this week</small></p></div>
            <div><span className="quick-icon">⌁</span><p><b>Campus clubs</b><small>{student.clubs}</small></p></div>
            <div className="quick-action"><span>View all activity</span><ArrowUpRight size={16} /></div>
          </div>
        </div>
      </div>

      <div className="floating-note">
        <span className="note-icon">✦</span>
        <div key={student.assignment} className="note-content"><small>UP NEXT</small><b>{student.assignment}</b><p>{student.due}</p></div>
        <span className="note-check">✓</span>
      </div>
      <div className="floating-chip">
        <span>★</span><div key={student.gpa} className="gpa-content"><b>{student.gpa} GPA</b><small>Great progress!</small></div>
      </div>
    </div>
  );
}
