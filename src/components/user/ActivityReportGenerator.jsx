import React, { useState } from "react";
import {
  Document,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
  AlignmentType,
  BorderStyle,
  ImageRun,
} from "docx";
import { saveAs } from "file-saver";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Header";
import Footer from "./Footer";

export default function ActivityReportGenerator() {
  const [formData, setFormData] = useState({
    activityType: "",
    className: "",
    semester: "",
    academicYear: "",
    courseName: "",
    courseCode: "",
    date: "",
    mapping: "",
    faculty: "",
    context: "",
    steps: [""],
    activityTopics: [""],
    groups: [{ groupName: "Group 1", students: [{ name: "", roll: "" }] }],
    outcome: "",
  });

  const [includeRubric, setIncludeRubric] = useState(false);

  const [photos, setPhotos] = useState([
    { group: "GROUP I", file: null, preview: null },
  ]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (index, file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const updated = [...photos];
      updated[index].file = file;
      updated[index].preview = e.target.result;
      setPhotos(updated);
    };
    reader.readAsDataURL(file);
  };

  const handleGroupChange = (index, value) => {
    const updated = [...photos];
    updated[index].group = value;
    setPhotos(updated);
  };

  const addPhotoRow = () => {
    setPhotos([
      ...photos,
      { group: `GROUP ${photos.length + 1}`, file: null, preview: null },
    ]);
  };

  const addStep = () =>
    setFormData({ ...formData, steps: [...formData.steps, ""] });

  const handleStepChange = (i, v) => {
    const s = [...formData.steps];
    s[i] = v;
    setFormData({ ...formData, steps: s });
  };

  const addActivityTopic = () =>
    setFormData({
      ...formData,
      activityTopics: [...formData.activityTopics, ""],
    });

  const handleActivityTopicChange = (i, v) => {
    const t = [...formData.activityTopics];
    t[i] = v;
    setFormData({ ...formData, activityTopics: t });
  };

  const addGroup = () =>
    setFormData({
      ...formData,
      groups: [
        ...formData.groups,
        {
          groupName: `Group ${formData.groups.length + 1}`,
          students: [{ name: "", roll: "" }],
        },
      ],
    });

  const handleGroupNameChange = (i, v) => {
    const g = [...formData.groups];
    g[i].groupName = v;
    setFormData({ ...formData, groups: g });
  };

  const addStudent = (gi) => {
    const g = [...formData.groups];
    g[gi].students.push({ name: "", roll: "" });
    setFormData({ ...formData, groups: g });
  };

  const handleStudentChange = (gi, si, f, v) => {
    const g = [...formData.groups];
    g[gi].students[si][f] = v;
    setFormData({ ...formData, groups: g });
  };

  
  const createMainTable = () =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: { top: {}, bottom: {}, left: {}, right: {} },
      rows: Object.entries({
        "Activity Type":" "+ formData.activityType,
        Class: " "+ formData.className,
        "Semester":" "+ formData.semester,
        "Academic Year":" "+ formData.academicYear,
        "Course Name":" "+ formData.courseName,
        "Course Code":" "+ formData.courseCode,
        "Date":" "+ formData.date,
        "Mapping with CO’s":" "+ formData.mapping,
        "Faculty In-charge":" "+ formData.faculty,
      }).map(
        ([label, value]) =>
          new TableRow({
            children: [
              new TableCell({
                children: [
                  new Paragraph({ children: [new TextRun({ text: label, bold: true })] }),
                ],
              }),
              new TableCell({ children: [new Paragraph({ text: value })] }),
            ],
          })
      ),
    });



  const createParticipantsTable = (students) => {
    const rows = [
      ["S. No.", "Name", "Roll No."],
      ...students.map((s, i) => [String(i + 1), s.name, s.roll]),
    ];
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {},
      rows: rows.map(
        (r) =>
          new TableRow({
            children: r.map((c) => new TableCell({ children: [new Paragraph(c)] })),
          })
      ),
    });
  };

const generateDoc = async () => {
   const afterTableBreak = new Paragraph({
  children: [new TextRun({ text: "", break:0 })],
});
  const docChildren = [
    new Paragraph({
      children: [new TextRun({ text: "DAV UNIVERSITY, JALANDHAR", bold: true, size: 36 })],
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({
      children: [new TextRun({ text: "ACTIVITY REPORT", bold: true, size: 28 })],
      alignment: AlignmentType.CENTER,
    }),
    createMainTable(),
   afterTableBreak,


    new Paragraph({
      children:[
        new TextRun({text: "Context: ", bold: true}),
        new TextRun({break: 1}),
        new TextRun({text: formData.context}),
      ] }),
    afterTableBreak,


    new Paragraph({ text: "Activity Steps:", bold: true }),
    ...formData.steps.map((s, i) => new Paragraph({ text: `Step ${i + 1}: ${s}` })),
    afterTableBreak,
    new Paragraph({ text: "Activity Topics:", bold: true }),
    ...formData.activityTopics.map((t, i) => new Paragraph({ text: `Topic ${i + 1}: ${t}` })),
    afterTableBreak,
    new Paragraph({ text: "Groups:", bold: true }),
    ...formData.groups.flatMap((g) => [
      new Paragraph({ text: g.groupName, bold: true }),
      createParticipantsTable(g.students),
    ]),
  ];

  if (includeRubric) {
    docChildren.push(
      new Paragraph({
        children: [
          new TextRun({
            text: "Assessment Rubric Table:",
            bold: true,
            size: 28,
            underline: {},
          }),
        ],
        spacing: { after: 300 },
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 1 },
          bottom: { style: BorderStyle.SINGLE, size: 1 },
          left: { style: BorderStyle.SINGLE, size: 1 },
          right: { style: BorderStyle.SINGLE, size: 1 },
          insideHorizontal: { style: BorderStyle.SINGLE, size: 1 },
          insideVertical: { style: BorderStyle.SINGLE, size: 1 },
        },
        rows: [
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph({ text: "Criteria", bold: true })] }),
              new TableCell({ children: [new Paragraph({ text: "10", bold: true })] }),
              new TableCell({ children: [new Paragraph({ text: "08", bold: true })] }),
              new TableCell({ children: [new Paragraph({ text: "06", bold: true })] }),
              new TableCell({ children: [new Paragraph({ text: "04", bold: true })] }),
              new TableCell({ children: [new Paragraph({ text: "02", bold: true })] }),
              new TableCell({ children: [new Paragraph({ text: "Points", bold: true })] }),
            ],
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph("Poster preparation & presentation")] }),
              new TableCell({
                children: [
                  new Paragraph(
                    "Excellent presentation with thorough explanation and correct answers to all questions."
                  ),
                ],
              }),
              new TableCell({
                children: [
                  new Paragraph(
                    "Excellent presentation with limited explanation and all questions are answered."
                  ),
                ],
              }),
              new TableCell({
                children: [
                  new Paragraph(
                    "Moderate presentation with good explanation but all questions were not answered."
                  ),
                ],
              }),
              new TableCell({
                children: [
                  new Paragraph(
                    "Moderate presentation with limited explanation and improper answers to questions."
                  ),
                ],
              }),
              new TableCell({
                children: [
                  new Paragraph(
                    "In case of indiscipline, absentia or no poster presentation."
                  ),
                ],
              }),
              new TableCell({ children: [new Paragraph("10")] }),
            ],
          }),
        ],
      })
    );
  }

  // ✅ Add Outcome Section after Rubric
  docChildren.push(
    new Paragraph({
      children: [
        new TextRun({ text: "Outcome: ", bold: true }),
        new TextRun({ text: formData.outcome || "N/A" }),
      ],
      spacing: { before: 200 },
    })
  );





  // 🖼️ Photos Section
  if (photos.some((p) => p.file)) {
    docChildren.push(
      new Paragraph({
        children: [new TextRun({ text: "Photos of Activity:", bold: true, size: 28 })],
        spacing: { after: 300 },
      })
    );

    for (let p of photos) {
      if (!p.file) continue;

      const imageBuffer = await p.file.arrayBuffer();

      const photoTable = new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                children: [
                  new Paragraph({
                    children: [
                      new ImageRun({
                        data: imageBuffer,
                        transformation: { width: 200, height: 150 },
                      }),
                    ],
                    alignment: AlignmentType.CENTER,
                  }),
                ],
              }),
              new TableCell({
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: p.group.toUpperCase(),
                        bold: true,
                        size: 24,
                      }),
                    ],
                    alignment: AlignmentType.CENTER,
                  }),
                ],
              }),
            ],
          }),
        ],
      });

      docChildren.push(photoTable);
    }
  }

  // ✅ Generate the DOC file
  const doc = new Document({ sections: [{ children: docChildren }] });
  const blob = await Packer.toBlob(doc);
  saveAs(blob, "ActivityReport.docx");
};

  // ---------- UI ----------
  return (
    
    <div>
      <Header child={"Activity Report Generator"}/>
      <div className="container py-5" style={{ maxWidth: "1000px" }}>
        <div
          className="card shadow-lg border-0"
          style={{
            borderRadius: "20px",
            background: "linear-gradient(135deg, #ffffff, #f2f7ff)",
          }}
        >
        <div className="card-body p-5">
        <h2
              className="text-center fw-bold mb-4"
              style={{ color: "#003366", letterSpacing: "1px" }}
            >
              🧾 Activity Report Generator
            </h2>
        
        <form className="row g-4">
              {/* Dropdown: Activity Type */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Activity Type</label>
                <select
                  className="form-select shadow-sm"
                  name="activityType"
                  value={formData.activityType}
                  onChange={handleChange}
                >
                  <option value="">Select Activity Type</option>
                  <option>Activity</option>
                  <option>Workshop</option>
                  <option>Seminar</option>
                  <option>Project Presentation</option>
                </select>
              </div>

              {/* Semester */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Semester</label>
                <select
                  className="form-select shadow-sm"
                  name="semester"
                  value={formData.semester}
                  onChange={handleChange}
                >
                  <option value="">Select Semester</option>
                  {[...Array(8)].map((_, i) => (
                    <option key={i}>{i + 1}</option>
                  ))}
                </select>
              </div>

              {/* Academic Year */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Academic Year</label>
                <select
                  className="form-select shadow-sm"
                  name="academicYear"
                  value={formData.academicYear}
                  onChange={handleChange}
                >
                  <option value="">Select Academic Year</option>
                  <option>2023-24</option>
                  <option>2024-25</option>
                  <option>2025-26</option>
                </select>
              </div>

              {/* Date Picker */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Date</label>
                <input
                  type="date"
                  className="form-control shadow-sm"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              {/* Mapping with COs */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Mapping with CO</label>
                <select
                  className="form-select shadow-sm"
                  name="mapping"
                  value={formData.mapping}
                  onChange={handleChange}
                >
                  <option value="">Select Mapping</option>
                  <option>CO1</option>
                  <option>CO2</option>
                  <option>CO3</option>
                  <option>CO4</option>
                </select>
              </div>
{["className", "courseName", "courseCode", "faculty"].map((key) => (
  <div className="col-md-6" key={key}>
    <label className="form-label fw-semibold">
      {/* Convert camelCase → "Class Name" etc */}
      {key
        .replace(/([A-Z])/g, " $1") // add space before capital
        .replace(/^./, (str) => str.toUpperCase())} {/* capitalize first letter */}
    </label>

    <input
      type="text"
      className="form-control border-0 shadow-sm"
      name={key} // camelCase name
      placeholder={`Enter ${key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase())}`}
      value={formData[key]}
      onChange={handleChange}
    />
  </div>
))}
              {/* Context */}
              <div className="col-12">
                <label className="form-label fw-semibold">Context</label>
                <textarea
                  name="context"
                  className="form-control border-0 shadow-sm"
                  rows="4"
                  placeholder="Describe the activity context..."
                  value={formData.context}
                  onChange={handleChange}
                />
              </div>

              {/* Steps */}
              <div className="col-12">
                <h5 className="fw-bold text-primary mt-3">Activity Steps</h5>
                {formData.steps.map((step, i) => (
                  <input
                    key={i}
                    className="form-control my-2 border-0 shadow-sm"
                    placeholder={`Step ${i + 1}`}
                    value={step}
                    onChange={(e) => handleStepChange(i, e.target.value)}
                  />
                ))}
                <button
                  type="button"
                  onClick={addStep}
                  className="btn btn-outline-primary mt-2 rounded-pill px-4"
                >
                  + Add Step
                </button>
              </div>

              {/* Topics */}
              <div className="col-12">
                <h5 className="fw-bold text-primary mt-3">Activity Topics</h5>
                {formData.activityTopics.map((topic, i) => (
                  <input
                    key={i}
                    className="form-control my-2 border-0 shadow-sm"
                    placeholder={`Topic ${i + 1}`}
                    value={topic}
                    onChange={(e) => handleActivityTopicChange(i, e.target.value)}
                  />
                ))}
                <button
                  type="button"
                  onClick={addActivityTopic}
                  className="btn btn-outline-primary mt-2 rounded-pill px-4"
                >
                  + Add Topic
                </button>
              </div>

              {/* Groups */}
              <div className="col-12">
                <h5 className="fw-bold text-primary mt-3">
                  Groups & Students
                </h5>
                {formData.groups.map((group, gi) => (
                  <div key={gi} className="p-3 my-3 bg-light rounded-3 shadow-sm">
                    <input
                      type="text"
                      className="form-control mb-3 border-0 shadow-sm"
                      placeholder="Group Name"
                      value={group.groupName}
                      onChange={(e) =>
                        handleGroupNameChange(gi, e.target.value)
                      }
                    />
                    {group.students.map((student, si) => (
                      <div key={si} className="d-flex gap-3 mb-2">
                        <input
                          type="text"
                          placeholder="Student Name"
                          value={student.name}
                          onChange={(e) =>
                            handleStudentChange(gi, si, "name", e.target.value)
                          }
                          className="form-control border-0 shadow-sm"
                        />
                        <input
                          type="text"
                          placeholder="Roll No."
                          value={student.roll}
                          onChange={(e) =>
                            handleStudentChange(gi, si, "roll", e.target.value)
                          }
                          className="form-control border-0 shadow-sm"
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => addStudent(gi)}
                      className="btn btn-sm btn-primary rounded-pill px-3 mt-2"
                    >
                      + Add Student
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addGroup}
                  className="btn btn-outline-primary mt-2 rounded-pill px-4"
                >
                  + Add Group
                </button>
              </div>
            </form>
 
             {/* ✅ Rubric Checkbox (added above outcome) */}
              <div className="col-12 mt-4">
                <div className="form-check">
                  <input
                    type="checkbox"
                    id="rubricCheck"
                    className="form-check-input"
                    // checked={includeRubric}
                    onChange={(e) => setIncludeRubric(e.target.checked)}
                  />
                  <label
                    htmlFor="rubricCheck"
                    className="form-check-label fw-semibold"
                  >
                    Include Assessment Rubric Table
                  </label>
                </div>
              </div>

              {/* outcome */}
              <div className="col-12">
                <label className="form-label fw-semibold">Outcome of Activity</label>
                <textarea
                  name="outcome"
                  className="form-control border-0 shadow-sm"
                  rows="4"
                  placeholder="Describe the activity Outcome..."
                  value={formData.outcome}
                  onChange={handleChange}
                />
              </div>
             
        {/* ... (keep your existing form here, omitted for brevity) */}

        {/* 🖼️ Photos Section */}
        <h5 className="fw-bold text-primary mt-4">Photos of Activity</h5>
        {photos.map((p, index) => (
          <div key={index} className="border rounded p-3 mb-4 bg-light">
            <div className="row align-items-center">
              <div className="col-md-4">
                <label className="form-label fw-bold">Select Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={(e) => handleFileChange(index, e.target.files[0])}
                />
                {p.preview && (
                  <img
                    src={p.preview}
                    alt="preview"
                    className="img-thumbnail mt-2"
                    style={{ width: "100%", maxHeight: "200px", objectFit: "contain" }}
                  />
                )}
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold">Group Name</label>
                <input
                  type="text"
                  value={p.group}
                  onChange={(e) => handleGroupChange(index, e.target.value)}
                  className="form-control"
                />
              </div>
            </div>
          </div>
        ))}
        <div className="text-center">
          <button className="btn btn-outline-secondary me-3" onClick={addPhotoRow}>
            ➕ Add Another Group Photo
          </button>
        </div>
 
        {/* 🪄 Generate DOC */}
        <div className="text-center mt-4">
          <button onClick={generateDoc} className="btn btn-lg btn-primary px-5 py-2 rounded-pill">
            📄 Download DOC
          </button>
        </div>
      </div>
      </div>
         </div>
      {/* <Footer /> */}
    </div>
  );
}