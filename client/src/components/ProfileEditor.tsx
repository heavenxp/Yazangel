import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Edit, Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProfileEditorProps {
  profile: any;
  trigger?: React.ReactNode;
}

export function ProfileEditor({ profile, trigger }: ProfileEditorProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetFormData = () => ({
    name: profile?.name || "",
    age: profile?.age?.toString() || "",
    height: profile?.height || "",
    bodyType: profile?.bodyType || "",
    ethnicity: profile?.ethnicity || "",
    hairColor: profile?.hairColor || "",
    eyeColor: profile?.eyeColor || "",
    piercings: profile?.piercings || "",
    tattoos: profile?.tattoos || "",
    smokes: profile?.smokes || "",
    drinks: profile?.drinks || "",
    education: profile?.education || "",
    tagline: profile?.tagline || "",
    description: profile?.description || "",
    country: profile?.country || "",
    state: profile?.state || "",
    city: profile?.city || "",
    location: profile?.location || "",
    availability: profile?.availability || "unavailable",
    availabilitySchedule: profile?.availabilitySchedule || "",
    policy: profile?.policy || "",
    contactInfo: profile?.contactInfo || "",
    phoneNumber: profile?.phoneNumber || "",
    blurLockType: profile?.blurLockType || "none",
    unlockPrice: profile?.unlockPrice?.toString() || "",
  });

  const [formData, setFormData] = useState(resetFormData());
  const [tags, setTags] = useState<string[]>(profile?.tags || []);
  const [newTag, setNewTag] = useState("");
  const [services, setServices] = useState<Array<{ name: string; hourlyRate: number }>>(
    profile?.services || []
  );
  const [socialMedia, setSocialMedia] = useState<Record<string, string>>(
    profile?.socialMedia || {}
  );

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (newOpen) {
      setFormData(resetFormData());
      setTags(profile?.tags || []);
      setServices(profile?.services || []);
      setSocialMedia(profile?.socialMedia || {});
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate blur lock type and price
    if (formData.blurLockType === "price" && (!formData.unlockPrice || parseInt(formData.unlockPrice as string) <= 0)) {
      toast({
        title: "Validation Error",
        description: "Please set a valid unlock price when using price-based blur lock",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Parse numeric fields properly
      const updateData = {
        ...formData,
        age: formData.age ? parseInt(formData.age as string) : null,
        unlockPrice: formData.unlockPrice ? parseInt(formData.unlockPrice as string) : null,
        tags,
        services: services.map(s => ({
          name: s.name,
          hourlyRate: typeof s.hourlyRate === 'string' ? parseInt(s.hourlyRate) : s.hourlyRate,
        })),
        socialMedia,
      };

      await apiRequest("PATCH", `/api/profiles/${profile.id}`, updateData);

      queryClient.invalidateQueries({ queryKey: ["/api/profiles", profile.id] });
      toast({
        title: "Success",
        description: "Profile updated successfully!",
      });
      setOpen(false);
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update profile",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const addTag = () => {
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
      setNewTag("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const addService = () => {
    setServices([...services, { name: "", hourlyRate: 0 }]);
  };

  const updateService = (index: number, field: string, value: any) => {
    const updated = [...services];
    updated[index] = { ...updated[index], [field]: value };
    setServices(updated);
  };

  const removeService = (index: number) => {
    setServices(services.filter((_, i) => i !== index));
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm" data-testid="button-edit-profile">
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="basic">Basic</TabsTrigger>
              <TabsTrigger value="physical">Physical</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="availability">Availability</TabsTrigger>
              <TabsTrigger value="privacy">Privacy</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    data-testid="input-age"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input
                  id="tagline"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  placeholder="A short catchy description"
                  data-testid="input-tagline"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">About Me</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  placeholder="Tell your story..."
                  data-testid="textarea-description"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    data-testid="input-country"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State/Region</Label>
                  <Input
                    id="state"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    data-testid="input-state"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required
                    data-testid="input-city"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Phone Number</Label>
                <Input
                  id="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                  data-testid="input-phone"
                />
              </div>
            </TabsContent>

            <TabsContent value="physical" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Height</Label>
                  <Input
                    id="height"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    placeholder="5'7&quot;"
                    data-testid="input-height"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bodyType">Body Type</Label>
                  <Select
                    value={formData.bodyType}
                    onValueChange={(value) => setFormData({ ...formData, bodyType: value })}
                  >
                    <SelectTrigger data-testid="select-body-type">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="slim">Slim</SelectItem>
                      <SelectItem value="athletic">Athletic</SelectItem>
                      <SelectItem value="average">Average</SelectItem>
                      <SelectItem value="curvy">Curvy</SelectItem>
                      <SelectItem value="plus-size">Plus Size</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ethnicity">Ethnicity</Label>
                  <Input
                    id="ethnicity"
                    value={formData.ethnicity}
                    onChange={(e) => setFormData({ ...formData, ethnicity: e.target.value })}
                    data-testid="input-ethnicity"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hairColor">Hair Color</Label>
                  <Input
                    id="hairColor"
                    value={formData.hairColor}
                    onChange={(e) => setFormData({ ...formData, hairColor: e.target.value })}
                    data-testid="input-hair-color"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eyeColor">Eye Color</Label>
                  <Input
                    id="eyeColor"
                    value={formData.eyeColor}
                    onChange={(e) => setFormData({ ...formData, eyeColor: e.target.value })}
                    data-testid="input-eye-color"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="education">Education</Label>
                  <Input
                    id="education"
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                    data-testid="input-education"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="piercings">Piercings</Label>
                  <Select
                    value={formData.piercings}
                    onValueChange={(value) => setFormData({ ...formData, piercings: value })}
                  >
                    <SelectTrigger data-testid="select-piercings">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="few">Few</SelectItem>
                      <SelectItem value="some">Some</SelectItem>
                      <SelectItem value="many">Many</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tattoos">Tattoos</Label>
                  <Select
                    value={formData.tattoos}
                    onValueChange={(value) => setFormData({ ...formData, tattoos: value })}
                  >
                    <SelectTrigger data-testid="select-tattoos">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="few">Few</SelectItem>
                      <SelectItem value="some">Some</SelectItem>
                      <SelectItem value="many">Many</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="smokes">Smokes</Label>
                  <Select
                    value={formData.smokes}
                    onValueChange={(value) => setFormData({ ...formData, smokes: value })}
                  >
                    <SelectTrigger data-testid="select-smokes">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no">No</SelectItem>
                      <SelectItem value="occasionally">Occasionally</SelectItem>
                      <SelectItem value="yes">Yes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="drinks">Drinks</Label>
                  <Select
                    value={formData.drinks}
                    onValueChange={(value) => setFormData({ ...formData, drinks: value })}
                  >
                    <SelectTrigger data-testid="select-drinks">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no">No</SelectItem>
                      <SelectItem value="socially">Socially</SelectItem>
                      <SelectItem value="yes">Yes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="services" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Tags</Label>
                <div className="flex gap-2 flex-wrap mb-2">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="gap-1" data-testid={`tag-${tag}`}>
                      {tag}
                      <X
                        className="w-3 h-3 cursor-pointer"
                        onClick={() => removeTag(tag)}
                        data-testid={`button-remove-tag-${tag}`}
                      />
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add tag (GFE, PSE, Travel...)"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    data-testid="input-new-tag"
                  />
                  <Button type="button" onClick={addTag} variant="outline" data-testid="button-add-tag">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Services & Rates</Label>
                  <Button
                    type="button"
                    onClick={addService}
                    variant="outline"
                    size="sm"
                    data-testid="button-add-service"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Service
                  </Button>
                </div>
                <div className="space-y-3">
                  {services.map((service, index) => (
                    <div key={index} className="flex gap-2 items-start">
                      <Input
                        value={service.name}
                        onChange={(e) => updateService(index, "name", e.target.value)}
                        placeholder="Service name"
                        className="flex-1"
                        data-testid={`input-service-name-${index}`}
                      />
                      <Input
                        type="number"
                        value={service.hourlyRate}
                        onChange={(e) =>
                          updateService(index, "hourlyRate", parseInt(e.target.value) || 0)
                        }
                        placeholder="Rate/hr"
                        className="w-32"
                        data-testid={`input-service-rate-${index}`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeService(index)}
                        data-testid={`button-remove-service-${index}`}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="policy">Policy & Terms</Label>
                <Textarea
                  id="policy"
                  value={formData.policy}
                  onChange={(e) => setFormData({ ...formData, policy: e.target.value })}
                  rows={4}
                  placeholder="Cancellation policy, requirements, rules..."
                  data-testid="textarea-policy"
                />
              </div>
            </TabsContent>

            <TabsContent value="availability" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="availability">Availability Status</Label>
                <Select
                  value={formData.availability}
                  onValueChange={(value) => setFormData({ ...formData, availability: value })}
                >
                  <SelectTrigger data-testid="select-availability">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available_now">Available Now</SelectItem>
                    <SelectItem value="available_tonight">Available Tonight</SelectItem>
                    <SelectItem value="unavailable">Unavailable</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="availabilitySchedule">Schedule & Hours</Label>
                <Textarea
                  id="availabilitySchedule"
                  value={formData.availabilitySchedule}
                  onChange={(e) =>
                    setFormData({ ...formData, availabilitySchedule: e.target.value })
                  }
                  rows={4}
                  placeholder="Mon-Fri: 6pm-2am&#10;Weekends: By appointment"
                  data-testid="textarea-schedule"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactInfo">Contact Instructions</Label>
                <Textarea
                  id="contactInfo"
                  value={formData.contactInfo}
                  onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                  rows={3}
                  placeholder="Preferred contact method, booking instructions..."
                  data-testid="textarea-contact-info"
                />
              </div>
            </TabsContent>

            <TabsContent value="privacy" className="space-y-4 mt-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="blurLockType">Photo Privacy</Label>
                  <Select
                    value={formData.blurLockType}
                    onValueChange={(value) => setFormData({ ...formData, blurLockType: value })}
                  >
                    <SelectTrigger data-testid="select-blur-lock">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Public - No blur</SelectItem>
                      <SelectItem value="everyone">Blurred - Unlock with gift</SelectItem>
                      <SelectItem value="price">Blurred - Unlock with price</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">
                    Control who can see your photos clearly
                  </p>
                </div>

                {formData.blurLockType === "price" && (
                  <div className="space-y-2">
                    <Label htmlFor="unlockPrice">Unlock Price ($)</Label>
                    <Input
                      id="unlockPrice"
                      type="number"
                      value={formData.unlockPrice}
                      onChange={(e) => setFormData({ ...formData, unlockPrice: e.target.value })}
                      placeholder="25"
                      data-testid="input-unlock-price"
                    />
                    <p className="text-sm text-muted-foreground">
                      Users pay this amount to view your photos unblurred
                    </p>
                  </div>
                )}

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Privacy Settings Guide</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>
                      <strong>Public:</strong> All photos visible to everyone
                    </li>
                    <li>
                      <strong>Unlock with gift:</strong> Photos blurred until user sends any gift
                    </li>
                    <li>
                      <strong>Unlock with price:</strong> Photos blurred until user pays set price
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-2 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} data-testid="button-save-profile">
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
