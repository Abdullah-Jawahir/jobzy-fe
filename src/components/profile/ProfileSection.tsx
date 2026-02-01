import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Upload,
  FileText,
  User,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  Edit3,
  Plus,
} from "lucide-react";

const extractedSkills = [
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "AWS",
  "GraphQL",
  "Python",
  "Docker",
];

const experience = [
  {
    title: "Senior Frontend Engineer",
    company: "TechCorp Inc.",
    period: "2021 - Present",
    current: true,
  },
  {
    title: "Frontend Developer",
    company: "StartupXYZ",
    period: "2019 - 2021",
  },
  {
    title: "Junior Developer",
    company: "Agency Co.",
    period: "2017 - 2019",
  },
];

export function ProfileSection() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-semibold text-foreground mb-2">
          CV & Profile
        </h1>
        <p className="text-muted-foreground">
          Manage your professional profile and uploaded CVs
        </p>
      </div>

      <div className="grid gap-6">
        {/* CV Upload Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent" />
              Your CVs
            </CardTitle>
            <Button variant="accent" size="sm" className="gap-1.5">
              <Upload className="w-4 h-4" />
              Upload New
            </Button>
          </CardHeader>
          <CardContent>
            <div className="border border-border rounded-xl p-4 bg-muted/30">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-foreground">
                      Resume_2024.pdf
                    </h3>
                    <Badge
                      variant="secondary"
                      className="text-xs bg-emerald-500/10 text-emerald-500"
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Primary
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Uploaded on Jan 5, 2024 • Skills extracted
                  </p>
                </div>
                <Button variant="ghost" size="icon-sm">
                  <Edit3 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Extracted Skills */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              Extracted Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {extractedSkills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm">
                  {skill}
                </Badge>
              ))}
              <Button
                variant="outline"
                size="sm"
                className="h-7 gap-1 text-muted-foreground"
              >
                <Plus className="w-3 h-3" />
                Add Skill
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Experience */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-accent" />
              Experience
            </CardTitle>
            <Button variant="ghost" size="sm" className="gap-1.5">
              <Edit3 className="w-4 h-4" />
              Edit
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {experience.map((exp, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground">
                        {exp.title}
                      </h3>
                      {exp.current && (
                        <Badge variant="secondary" className="text-xs">
                          Current
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {exp.company}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono mt-1">
                      {exp.period}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
