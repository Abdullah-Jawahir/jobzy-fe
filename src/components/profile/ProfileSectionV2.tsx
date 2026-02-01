import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Upload,
  FileText,
  User,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  Edit3,
  Plus,
  Loader2,
  Save,
  AlertCircle,
  X,
} from "lucide-react";
import userService from "@/services/userService";
import { useAuth } from "@/contexts/AuthContext";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
}

interface UserPreferences {
  locations: string[];
  jobTypes: string[];
  experienceLevel: string;
  minSalary?: number;
  maxSalary?: number;
  remoteOnly: boolean;
}

interface Skill {
  skillName: string;
  proficiencyLevel: string;
}

export function ProfileSectionV2() {
  const { user } = useAuth();
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isLoadingPrefs, setIsLoadingPrefs] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserProfile>({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [preferences, setPreferences] = useState<UserPreferences>({
    locations: [],
    jobTypes: [],
    experienceLevel: "MID",
    minSalary: undefined,
    maxSalary: undefined,
    remoteOnly: false,
  });

  const [skills, setSkills] = useState<Skill[]>([]);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingPrefs, setIsEditingPrefs] = useState(false);
  const [newSkill, setNewSkill] = useState({ skillName: "", proficiencyLevel: "INTERMEDIATE" });

  useEffect(() => {
    loadProfile();
    loadPreferences();
  }, []);

  const loadProfile = async () => {
    try {
      setIsLoadingProfile(true);
      const data = await userService.getProfile();
      setProfile({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
      });
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Failed to load profile");
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const loadPreferences = async () => {
    try {
      setIsLoadingPrefs(true);
      const data = await userService.getPreferences();
      setPreferences({
        locations: data.preferredLocations || [],
        jobTypes: data.preferredJobTypes || [],
        experienceLevel: data.experienceLevel || "MID",
        minSalary: data.minSalary || undefined,
        maxSalary: data.maxSalary || undefined,
        remoteOnly: data.remoteOnly || false,
      });
      setSkills(data.skills || []);
    } catch (err) {
      console.error("Failed to load preferences:", err);
    } finally {
      setIsLoadingPrefs(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);
      setError(null);
      setSuccess(null);
      await userService.updateProfile(profile);
      setSuccess("Profile updated successfully!");
      setIsEditingProfile(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSavePreferences = async () => {
    try {
      setIsSaving(true);
      setError(null);
      setSuccess(null);

      // Map frontend fields to backend field names
      const backendPreferences = {
        preferredLocations: preferences.locations,
        preferredJobTypes: preferences.jobTypes,
        experienceLevel: preferences.experienceLevel,
        minSalary: preferences.minSalary || null,
        maxSalary: preferences.maxSalary || null,
        remoteOnly: preferences.remoteOnly,
      };

      await userService.updatePreferences(backendPreferences);
      setSuccess("Preferences updated successfully!");
      setIsEditingPrefs(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Failed to update preferences");
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddSkill = async () => {
    if (!newSkill.skillName.trim()) return;

    try {
      setIsSaving(true);
      const updatedSkills = [...skills, newSkill];
      await userService.updateSkills(updatedSkills);
      setSkills(updatedSkills);
      setNewSkill({ skillName: "", proficiencyLevel: "INTERMEDIATE" });
      setSuccess("Skill added successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Failed to add skill");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveSkill = async (index: number) => {
    try {
      setIsSaving(true);
      const updatedSkills = skills.filter((_, i) => i !== index);
      await userService.updateSkills(updatedSkills);
      setSkills(updatedSkills);
      setSuccess("Skill removed successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Failed to remove skill");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoadingProfile || isLoadingPrefs) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-3" />
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-semibold text-foreground mb-2">
          Profile & Preferences
        </h1>
        <p className="text-muted-foreground">
          Manage your professional profile and job preferences
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="mb-6 border-emerald-500/50 bg-emerald-500/10">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <AlertDescription className="text-emerald-500">{success}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6">
        {/* Profile Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="w-5 h-5 text-accent" />
              Personal Information
            </CardTitle>
            {!isEditingProfile ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditingProfile(true)}
                className="gap-1.5"
              >
                <Edit3 className="w-4 h-4" />
                Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsEditingProfile(false);
                    loadProfile();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="accent"
                  size="sm"
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="gap-1.5"
                >
                  {isSaving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  Save
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={profile.firstName}
                    onChange={(e) =>
                      setProfile({ ...profile, firstName: e.target.value })
                    }
                    disabled={!isEditingProfile}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={profile.lastName}
                    onChange={(e) =>
                      setProfile({ ...profile, lastName: e.target.value })
                    }
                    disabled={!isEditingProfile}
                    className="mt-1.5"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  disabled
                  className="mt-1.5"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-accent" />
              Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {skills.map((skill, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-sm px-3 py-1 flex items-center gap-1.5"
                >
                  {skill.skillName}
                  <button
                    onClick={() => handleRemoveSkill(index)}
                    className="ml-1 hover:text-red-500"
                    disabled={isSaving}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Add a skill..."
                value={newSkill.skillName}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, skillName: e.target.value })
                }
                onKeyPress={(e) => e.key === "Enter" && handleAddSkill()}
              />
              <select
                className="px-3 py-2 rounded-md border border-border bg-background"
                value={newSkill.proficiencyLevel}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, proficiencyLevel: e.target.value })
                }
              >
                <option value="BEGINNER">Beginner</option>
                <option value="INTERMEDIATE">Intermediate</option>
                <option value="ADVANCED">Advanced</option>
                <option value="EXPERT">Expert</option>
              </select>
              <Button
                onClick={handleAddSkill}
                disabled={isSaving || !newSkill.skillName.trim()}
                className="gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Job Preferences Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-accent" />
              Job Preferences
            </CardTitle>
            {!isEditingPrefs ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditingPrefs(true)}
                className="gap-1.5"
              >
                <Edit3 className="w-4 h-4" />
                Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsEditingPrefs(false);
                    loadPreferences();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="accent"
                  size="sm"
                  onClick={handleSavePreferences}
                  disabled={isSaving}
                  className="gap-1.5"
                >
                  {isSaving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  Save
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div>
                <Label htmlFor="experienceLevel">Experience Level</Label>
                <select
                  id="experienceLevel"
                  className="w-full px-3 py-2 mt-1.5 rounded-md border border-border bg-background"
                  value={preferences.experienceLevel}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      experienceLevel: e.target.value,
                    })
                  }
                  disabled={!isEditingPrefs}
                >
                  <option value="ENTRY">Entry Level</option>
                  <option value="MID">Mid Level</option>
                  <option value="SENIOR">Senior Level</option>
                  <option value="LEAD">Lead/Principal</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="minSalary">Minimum Salary</Label>
                  <div className="relative mt-1.5">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="minSalary"
                      type="number"
                      placeholder="50000"
                      value={preferences.minSalary || ""}
                      onChange={(e) =>
                        setPreferences({
                          ...preferences,
                          minSalary: e.target.value ? parseInt(e.target.value) : undefined,
                        })
                      }
                      disabled={!isEditingPrefs}
                      className="pl-7"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="maxSalary">Maximum Salary</Label>
                  <div className="relative mt-1.5">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="maxSalary"
                      type="number"
                      placeholder="120000"
                      value={preferences.maxSalary || ""}
                      onChange={(e) =>
                        setPreferences({
                          ...preferences,
                          maxSalary: e.target.value ? parseInt(e.target.value) : undefined,
                        })
                      }
                      disabled={!isEditingPrefs}
                      className="pl-7"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remoteOnly"
                  checked={preferences.remoteOnly}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      remoteOnly: e.target.checked,
                    })
                  }
                  disabled={!isEditingPrefs}
                  className="rounded"
                />
                <Label htmlFor="remoteOnly" className="cursor-pointer">
                  Remote positions only
                </Label>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
