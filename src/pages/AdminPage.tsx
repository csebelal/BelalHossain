import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Archive,
  Briefcase,
  Check,
  Edit3,
  FileText,
  FolderKanban,
  Gauge,
  Globe,
  Inbox,
  LogOut,
  MessageSquareQuote,
  Plus,
  Settings,
  Sliders,
  Trash2,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { AdminAuthGate } from '@/src/components/admin/AdminAuthGate';
import { ImageUploaderField, InputField, TextAreaField } from '@/src/components/admin/AdminEditors';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { portfolioApi } from '@/src/lib/api';
import type {
  BlogPost,
  ClientLogo,
  Project,
  Service,
  SiteSettings,
  Skill,
  Testimonial,
} from '@/src/types/portfolio';

type AdminTab =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'services'
  | 'skills'
  | 'blog'
  | 'testimonials'
  | 'logos'
  | 'messages';

function AdminDashboardContent() {
  const queryClient = useQueryClient();
  const { adminUser, logoutAdmin } = usePortfolio();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin-overview'],
    queryFn: portfolioApi.getAdminOverview,
  });

  const syncAll = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['admin-overview'] }),
      queryClient.invalidateQueries({ queryKey: ['portfolio-bootstrap'] }),
      queryClient.invalidateQueries({ queryKey: ['projects-list'] }),
      queryClient.invalidateQueries({ queryKey: ['blog-list'] }),
    ]);
  };

  // Profile & Settings state
  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  // Project editor state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState<Omit<Project, 'id'>>({
    slug: '',
    title: '',
    category: 'Cloud & Systems',
    client: '',
    role: '',
    summary: '',
    overview: '',
    challenge: '',
    solution: '',
    impactMetric: '',
    technologies: ['TypeScript', 'React', 'Node.js'],
    coverImage: '/src/assets/images/project_cloud_mesh_1796899082315.jpg',
    gallery: [],
    liveUrl: '',
    projectDate: '2026-12',
    featured: true,
    published: true,
    order: 1,
  });

  // Service editor state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<Omit<Service, 'id'>>({
    slug: '',
    indexLabel: '05',
    title: '',
    shortDescription: '',
    fullDescription: '',
    deliverables: ['Architecture blueprint', 'Production implementation'],
    architectureStack: ['TypeScript', 'React'],
    previewImage: '/src/assets/images/about_studio_workspace_1796899025561.jpg',
    order: 5,
    published: true,
  });

  // Skill editor state
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillForm, setSkillForm] = useState<Omit<Skill, 'id'>>({
    name: '',
    category: 'Engineering',
    percentage: 85,
    order: 7,
  });

  // Blog editor state
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postForm, setPostForm] = useState<Omit<BlogPost, 'id'>>({
    slug: '',
    title: '',
    category: 'Architecture',
    excerpt: '',
    content: '',
    featuredImage: '/src/assets/images/blog_editorial_systems_1796899113583.jpg',
    publishedAt: new Date().toISOString().slice(0, 10),
    readTime: '5 min read',
    status: 'published',
    metaTitle: '',
    metaDescription: '',
    ogImage: '',
  });

  // Testimonial editor state
  const [editingTestId, setEditingTestId] = useState<string | null>(null);
  const [testForm, setTestForm] = useState<Omit<Testimonial, 'id'>>({
    clientName: '',
    designation: '',
    companyName: '',
    avatarUrl: '',
    quote: '',
    outcome: '',
    published: true,
    order: 4,
  });

  // Logo & Category & Social editor state
  const [logoForm, setLogoForm] = useState<Omit<ClientLogo, 'id'>>({
    companyName: '',
    logoUrl: '',
    monogram: 'NV',
    websiteUrl: '',
    enabled: true,
    order: 7,
  });
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<'project' | 'blog'>('project');
  const [newSocial, setNewSocial] = useState({ platform: '', label: '', url: '', order: 5 });

  // Password change state
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });

  // Messages filter
  const [msgFilter, setMsgFilter] = useState<'all' | 'unread' | 'read' | 'archived'>('all');

  useEffect(() => {
    if (data?.data.siteSettings) {
      setSettingsForm(data.data.siteSettings);
    }
  }, [data]);

  if (isLoading || !data || !settingsForm) {
    return (
      <div className="min-h-screen pt-28 max-w-7xl mx-auto px-5 space-y-6">
        <div className="h-10 w-64 bg-[#ECE8DF] rounded animate-pulse" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="h-28 bg-[#ECE8DF] rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen pt-32 text-center space-y-4">
        <p className="text-sm text-[#5C5A55]">Unable to load CMS data.</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="px-4 py-2 rounded-lg bg-[#141413] text-white text-xs cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  const { stats, data: cms } = data;

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <Gauge className="w-4 h-4" /> },
    { id: 'profile', label: 'Profile & Settings', icon: <Settings className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <FolderKanban className="w-4 h-4" /> },
    { id: 'services', label: 'Services', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'skills', label: 'Skills', icon: <Sliders className="w-4 h-4" /> },
    { id: 'blog', label: 'Blog CMS', icon: <FileText className="w-4 h-4" /> },
    { id: 'testimonials', label: 'Testimonials', icon: <MessageSquareQuote className="w-4 h-4" /> },
    { id: 'logos', label: 'Logos & Taxonomies', icon: <Globe className="w-4 h-4" /> },
    { id: 'messages', label: `Inquiries (${stats.unreadMessages})`, icon: <Inbox className="w-4 h-4" /> },
  ];

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await portfolioApi.updateSettings(settingsForm);
      await syncAll();
      toast.success('Profile and website settings saved');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProjectId) {
        await portfolioApi.updateProject(editingProjectId, projectForm);
        toast.success('Project updated');
      } else {
        await portfolioApi.createProject(projectForm);
        toast.success('Project created');
      }
      setEditingProjectId(null);
      setProjectForm({
        ...projectForm,
        slug: '',
        title: '',
        client: '',
        role: '',
        summary: '',
        overview: '',
        challenge: '',
        solution: '',
        impactMetric: '',
        liveUrl: '',
      });
      await syncAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save project');
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingServiceId) {
        await portfolioApi.updateService(editingServiceId, serviceForm);
        toast.success('Service updated');
      } else {
        await portfolioApi.createService(serviceForm);
        toast.success('Service created');
      }
      setEditingServiceId(null);
      setServiceForm({
        ...serviceForm,
        slug: '',
        title: '',
        shortDescription: '',
        fullDescription: '',
      });
      await syncAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save service');
    }
  };

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingSkillId) {
        await portfolioApi.updateSkill(editingSkillId, skillForm);
        toast.success('Skill updated');
      } else {
        await portfolioApi.createSkill(skillForm);
        toast.success('Skill added');
      }
      setEditingSkillId(null);
      setSkillForm({ name: '', category: 'Engineering', percentage: 85, order: cms.skills.length + 1 });
      await syncAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save skill');
    }
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPostId) {
        await portfolioApi.updateBlogPost(editingPostId, postForm);
        toast.success('Article updated');
      } else {
        await portfolioApi.createBlogPost(postForm);
        toast.success('Article created');
      }
      setEditingPostId(null);
      setPostForm({
        slug: '',
        title: '',
        category: 'Architecture',
        excerpt: '',
        content: '',
        featuredImage: '/src/assets/images/blog_editorial_systems_1796899113583.jpg',
        publishedAt: new Date().toISOString().slice(0, 10),
        readTime: '5 min read',
        status: 'published',
        metaTitle: '',
        metaDescription: '',
        ogImage: '',
      });
      await syncAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save article');
    }
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingTestId) {
        await portfolioApi.updateTestimonial(editingTestId, testForm);
        toast.success('Testimonial updated');
      } else {
        await portfolioApi.createTestimonial(testForm);
        toast.success('Testimonial added');
      }
      setEditingTestId(null);
      setTestForm({
        clientName: '',
        designation: '',
        companyName: '',
        avatarUrl: '',
        quote: '',
        outcome: '',
        published: true,
        order: cms.testimonials.length + 1,
      });
      await syncAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save testimonial');
    }
  };

  const filteredMessages = cms.contactMessages.filter((m) =>
    msgFilter === 'all' ? true : m.status === msgFilter
  );

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* CMS Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E3DFD7]">
          <div>
            <p className="text-xs font-medium text-[var(--accent)]">Content Management System</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#141413]">
              Portfolio Studio Workspace
            </h1>
            <p className="text-xs text-[#5C5A55] mt-1">
              Signed in as {adminUser?.email} · Changes publish directly to the live site.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="px-4 py-2 rounded-lg border border-[#E3DFD7] bg-[#F2EFE9] text-xs font-medium text-[#141413] hover:border-[var(--accent)] transition-colors"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#141413] text-white text-xs font-medium hover:bg-[var(--accent)] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 py-5 border-b border-[#E3DFD7]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#141413] text-white'
                  : 'bg-[#F2EFE9] text-[#5C5A55] hover:text-[#141413] border border-[#E3DFD7]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="pt-8">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-10">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { label: 'Projects', val: stats.totalProjects },
                  { label: 'Services', val: stats.totalServices },
                  { label: 'Skills', val: stats.totalSkills },
                  { label: 'Blog Posts', val: stats.totalBlogPosts },
                  { label: 'Testimonials', val: stats.totalTestimonials },
                  { label: 'Unread Inquiries', val: stats.unreadMessages },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl bg-[#F2EFE9] border border-[#E3DFD7] p-5"
                  >
                    <p className="text-xs text-[#5C5A55]">{kpi.label}</p>
                    <p className="font-tabular text-3xl font-semibold text-[#141413] mt-2">
                      {kpi.val}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-xl font-semibold text-[#141413]">
                    Recent Inquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('messages')}
                    className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Open Inbox
                  </button>
                </div>
                {cms.contactMessages.length === 0 ? (
                  <p className="text-sm text-[#5C5A55]">No inquiries recorded yet.</p>
                ) : (
                  <div className="divide-y divide-[#E3DFD7]">
                    {cms.contactMessages.slice(0, 4).map((msg) => (
                      <div key={msg.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#141413]">
                            {msg.fullName} · <span className="font-normal text-[#5C5A55]">{msg.subject}</span>
                          </p>
                          <p className="text-xs text-[#5C5A55]">
                            {msg.email} · Budget: {msg.budget}
                          </p>
                        </div>
                        <span className="font-tabular text-xs text-[var(--accent)]">
                          {msg.status} · {msg.createdAt.slice(0, 10)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PROFILE & SETTINGS */}
          {activeTab === 'profile' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                onSubmit={handleSaveSettings}
                className="lg:col-span-8 rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-5"
              >
                <h2 className="font-display text-xl font-semibold text-[#141413]">
                  Identity, Biography & Global Settings
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Brand Wordmark"
                    value={settingsForm.brandName}
                    onChange={(v) => setSettingsForm({ ...settingsForm, brandName: v })}
                    required
                  />
                  <InputField
                    label="Executive Role Title"
                    value={settingsForm.roleTitle}
                    onChange={(v) => setSettingsForm({ ...settingsForm, roleTitle: v })}
                    required
                  />
                  <InputField
                    label="Hero First Name"
                    value={settingsForm.heroFirstName}
                    onChange={(v) => setSettingsForm({ ...settingsForm, heroFirstName: v })}
                    required
                  />
                  <InputField
                    label="Hero Last Name"
                    value={settingsForm.heroLastName}
                    onChange={(v) => setSettingsForm({ ...settingsForm, heroLastName: v })}
                    required
                  />
                </div>

                <InputField
                  label="Hero Intro Label"
                  value={settingsForm.introLabel}
                  onChange={(v) => setSettingsForm({ ...settingsForm, introLabel: v })}
                />
                <TextAreaField
                  label="Hero Tagline"
                  value={settingsForm.heroTagline}
                  onChange={(v) => setSettingsForm({ ...settingsForm, heroTagline: v })}
                  rows={2}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Specialties (comma-separated)"
                    value={settingsForm.specialties.join(', ')}
                    onChange={(v) =>
                      setSettingsForm({
                        ...settingsForm,
                        specialties: v
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                  <InputField
                    label="Marquee Attributes (comma-separated)"
                    value={settingsForm.marqueeItems.join(', ')}
                    onChange={(v) =>
                      setSettingsForm({
                        ...settingsForm,
                        marqueeItems: v
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ImageUploaderField
                    label="Hero Portrait Image"
                    value={settingsForm.profileImage}
                    onChange={(v) => setSettingsForm({ ...settingsForm, profileImage: v })}
                  />
                  <ImageUploaderField
                    label="About Studio Image"
                    value={settingsForm.studioImage}
                    onChange={(v) => setSettingsForm({ ...settingsForm, studioImage: v })}
                  />
                  <ImageUploaderField
                    label="Brand Monogram Logo"
                    value={settingsForm.logoUrl}
                    onChange={(v) => setSettingsForm({ ...settingsForm, logoUrl: v })}
                  />
                  <ImageUploaderField
                    label="Full Brand Lockup Logo"
                    value={settingsForm.fullLogoUrl}
                    onChange={(v) => setSettingsForm({ ...settingsForm, fullLogoUrl: v })}
                  />
                </div>

                <InputField
                  label="About Section Heading"
                  value={settingsForm.aboutHeading}
                  onChange={(v) => setSettingsForm({ ...settingsForm, aboutHeading: v })}
                />
                <TextAreaField
                  label="Primary Biography"
                  value={settingsForm.aboutBiography}
                  onChange={(v) => setSettingsForm({ ...settingsForm, aboutBiography: v })}
                  rows={3}
                />
                <TextAreaField
                  label="Secondary Biography"
                  value={settingsForm.aboutSecondaryBio}
                  onChange={(v) => setSettingsForm({ ...settingsForm, aboutSecondaryBio: v })}
                  rows={3}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <InputField
                    label="Signature Text"
                    value={settingsForm.signatureText}
                    onChange={(v) => setSettingsForm({ ...settingsForm, signatureText: v })}
                  />
                  <InputField
                    label="Experience Metric"
                    value={settingsForm.experienceYears}
                    onChange={(v) => setSettingsForm({ ...settingsForm, experienceYears: v })}
                  />
                  <InputField
                    label="Platforms Delivered"
                    value={settingsForm.systemsDelivered}
                    onChange={(v) => setSettingsForm({ ...settingsForm, systemsDelivered: v })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Contact Email"
                    type="email"
                    value={settingsForm.contactEmail}
                    onChange={(v) => setSettingsForm({ ...settingsForm, contactEmail: v })}
                  />
                  <InputField
                    label="Contact Phone"
                    value={settingsForm.contactPhone}
                    onChange={(v) => setSettingsForm({ ...settingsForm, contactPhone: v })}
                  />
                  <InputField
                    label="Location"
                    value={settingsForm.location}
                    onChange={(v) => setSettingsForm({ ...settingsForm, location: v })}
                  />
                  <InputField
                    label="CV PDF URL"
                    value={settingsForm.cvUrl}
                    onChange={(v) => setSettingsForm({ ...settingsForm, cvUrl: v })}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Languages"
                    value={settingsForm.languages}
                    onChange={(v) => setSettingsForm({ ...settingsForm, languages: v })}
                  />
                  <InputField
                    label="Availability & Preferred Locations"
                    value={settingsForm.availabilityDetails}
                    onChange={(v) => setSettingsForm({ ...settingsForm, availabilityDetails: v })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                  <div>
                    <label className="block text-xs font-medium text-[#141413] mb-1">
                      Accent Theme Color
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={settingsForm.accentColor}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, accentColor: e.target.value })
                        }
                        className="w-11 h-10 rounded border border-[#E3DFD7] cursor-pointer"
                      />
                      <input
                        type="text"
                        value={settingsForm.accentColor}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, accentColor: e.target.value })
                        }
                        className="flex-1 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3 py-2 text-sm font-tabular"
                      />
                    </div>
                  </div>
                  <InputField
                    label="Availability Notice"
                    value={settingsForm.availabilityNote}
                    onChange={(v) => setSettingsForm({ ...settingsForm, availabilityNote: v })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Default SEO Title"
                    value={settingsForm.seoTitle}
                    onChange={(v) => setSettingsForm({ ...settingsForm, seoTitle: v })}
                  />
                  <InputField
                    label="Footer CTA Heading"
                    value={settingsForm.footerHeading}
                    onChange={(v) => setSettingsForm({ ...settingsForm, footerHeading: v })}
                  />
                </div>
                <TextAreaField
                  label="Default SEO Description"
                  value={settingsForm.seoDescription}
                  onChange={(v) => setSettingsForm({ ...settingsForm, seoDescription: v })}
                  rows={2}
                />

                <button
                  type="submit"
                  disabled={savingSettings}
                  className="px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-[var(--accent)] transition-colors cursor-pointer"
                >
                  {savingSettings ? 'Saving...' : 'Save Settings & Publish'}
                </button>
              </form>

              {/* Right Column: Social Links & Password */}
              <div className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#141413]">
                    Social Links
                  </h3>
                  <div className="space-y-2.5">
                    {cms.socialLinks.map((link) => (
                      <div
                        key={link.id}
                        className="flex items-center justify-between gap-3 rounded-lg bg-[#FAF8F4] border border-[#E3DFD7] px-3 py-2 text-xs"
                      >
                        <div className="truncate">
                          <p className="font-semibold text-[#141413]">{link.label}</p>
                          <p className="text-[#5C5A55] truncate">{link.url}</p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await portfolioApi.deleteSocialLink(link.id);
                            await syncAll();
                            toast.success('Link removed');
                          }}
                          aria-label={`Delete ${link.label}`}
                          className="text-[#5C5A55] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 pt-3 border-t border-[#E3DFD7]">
                    <InputField
                      label="Label"
                      value={newSocial.label}
                      onChange={(v) => setNewSocial({ ...newSocial, label: v, platform: v })}
                      placeholder="GitHub"
                    />
                    <InputField
                      label="URL"
                      value={newSocial.url}
                      onChange={(v) => setNewSocial({ ...newSocial, url: v })}
                      placeholder="https://github.com/..."
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        if (!newSocial.label || !newSocial.url) return;
                        try {
                          await portfolioApi.createSocialLink(newSocial);
                          setNewSocial({ platform: '', label: '', url: '', order: cms.socialLinks.length + 1 });
                          await syncAll();
                          toast.success('Social link added');
                        } catch (err) {
                          toast.error(err instanceof Error ? err.message : 'Failed');
                        }
                      }}
                      className="w-full py-2 rounded-lg bg-[#141413] text-white text-xs font-medium hover:bg-[var(--accent)] cursor-pointer"
                    >
                      Add Social Link
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-3">
                  <h3 className="font-display text-lg font-semibold text-[#141413]">
                    Update Admin Password
                  </h3>
                  <InputField
                    label="Current Password"
                    type="password"
                    value={pwForm.currentPassword}
                    onChange={(v) => setPwForm({ ...pwForm, currentPassword: v })}
                  />
                  <InputField
                    label="New Password (min 8 chars)"
                    type="password"
                    value={pwForm.newPassword}
                    onChange={(v) => setPwForm({ ...pwForm, newPassword: v })}
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const res = await portfolioApi.changePassword(pwForm);
                        setPwForm({ currentPassword: '', newPassword: '' });
                        toast.success(res.message);
                      } catch (err) {
                        toast.error(err instanceof Error ? err.message : 'Unable to update password');
                      }
                    }}
                    className="w-full py-2 rounded-lg border border-[#141413] text-xs font-medium text-[#141413] hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
                  >
                    Update Password
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PROJECTS CRUD */}
          {activeTab === 'projects' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                onSubmit={handleSaveProject}
                className="lg:col-span-6 rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold text-[#141413]">
                    {editingProjectId ? 'Edit Project' : 'Create Project'}
                  </h2>
                  {editingProjectId && (
                    <button
                      type="button"
                      onClick={() => setEditingProjectId(null)}
                      className="text-xs text-[var(--accent)] cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InputField
                    label="Project Title *"
                    required
                    value={projectForm.title}
                    onChange={(v) => setProjectForm({ ...projectForm, title: v })}
                  />
                  <InputField
                    label="Category *"
                    required
                    value={projectForm.category}
                    onChange={(v) => setProjectForm({ ...projectForm, category: v })}
                  />
                  <InputField
                    label="Client *"
                    required
                    value={projectForm.client}
                    onChange={(v) => setProjectForm({ ...projectForm, client: v })}
                  />
                  <InputField
                    label="Role *"
                    required
                    value={projectForm.role}
                    onChange={(v) => setProjectForm({ ...projectForm, role: v })}
                  />
                  <InputField
                    label="Date (YYYY-MM) *"
                    required
                    value={projectForm.projectDate}
                    onChange={(v) => setProjectForm({ ...projectForm, projectDate: v })}
                  />
                  <InputField
                    label="Display Order"
                    type="number"
                    value={projectForm.order}
                    onChange={(v) => setProjectForm({ ...projectForm, order: Number(v) || 0 })}
                  />
                </div>

                <ImageUploaderField
                  label="Cover Image"
                  value={projectForm.coverImage}
                  onChange={(v) => setProjectForm({ ...projectForm, coverImage: v })}
                />

                <InputField
                  label="Measured Impact Metric"
                  value={projectForm.impactMetric}
                  onChange={(v) => setProjectForm({ ...projectForm, impactMetric: v })}
                  placeholder="64% faster MTTR across 42 PoPs"
                />
                <InputField
                  label="Technologies (comma-separated)"
                  value={projectForm.technologies.join(', ')}
                  onChange={(v) =>
                    setProjectForm({
                      ...projectForm,
                      technologies: v
                        .split(',')
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                />
                <InputField
                  label="Live URL (optional)"
                  value={projectForm.liveUrl}
                  onChange={(v) => setProjectForm({ ...projectForm, liveUrl: v })}
                />

                <TextAreaField
                  label="Short Summary *"
                  value={projectForm.summary}
                  onChange={(v) => setProjectForm({ ...projectForm, summary: v })}
                  rows={2}
                />
                <TextAreaField
                  label="Overview *"
                  value={projectForm.overview}
                  onChange={(v) => setProjectForm({ ...projectForm, overview: v })}
                  rows={2}
                />
                <TextAreaField
                  label="Challenge *"
                  value={projectForm.challenge}
                  onChange={(v) => setProjectForm({ ...projectForm, challenge: v })}
                  rows={2}
                />
                <TextAreaField
                  label="Solution *"
                  value={projectForm.solution}
                  onChange={(v) => setProjectForm({ ...projectForm, solution: v })}
                  rows={2}
                />

                <div className="flex items-center gap-6">
                  <label className="inline-flex items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={projectForm.featured}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, featured: e.target.checked })
                      }
                    />
                    Featured on Home
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={projectForm.published}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, published: e.target.checked })
                      }
                    />
                    Published
                  </label>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-[var(--accent)] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingProjectId ? 'Update Project' : 'Save Project'}</span>
                </button>
              </form>

              <div className="lg:col-span-6 space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#141413]">
                  Existing Projects ({cms.projects.length})
                </h2>
                {cms.projects.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl bg-[#F2EFE9] border border-[#E3DFD7] p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[var(--accent)]">
                        {p.category} · {p.published ? 'Published' : 'Draft'} · Order #{p.order}
                      </p>
                      <h3 className="font-display text-base font-semibold text-[#141413] mt-0.5">
                        {p.title}
                      </h3>
                      <p className="text-xs text-[#5C5A55] mt-1">{p.summary}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProjectId(p.id);
                          const { id: _id, ...rest } = p;
                          setProjectForm(rest);
                        }}
                        aria-label={`Edit ${p.title}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] hover:border-[var(--accent)] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await portfolioApi.deleteProject(p.id);
                          await syncAll();
                          toast.success('Project deleted');
                        }}
                        aria-label={`Delete ${p.title}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SERVICES CRUD */}
          {activeTab === 'services' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                onSubmit={handleSaveService}
                className="lg:col-span-6 rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-4"
              >
                <h2 className="font-display text-xl font-semibold text-[#141413]">
                  {editingServiceId ? 'Edit Service' : 'Create Service'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <InputField
                    label="Index (e.g. 01)"
                    required
                    value={serviceForm.indexLabel}
                    onChange={(v) => setServiceForm({ ...serviceForm, indexLabel: v })}
                  />
                  <div className="sm:col-span-2">
                    <InputField
                      label="Service Title *"
                      required
                      value={serviceForm.title}
                      onChange={(v) => setServiceForm({ ...serviceForm, title: v })}
                    />
                  </div>
                </div>
                <TextAreaField
                  label="Short Description *"
                  value={serviceForm.shortDescription}
                  onChange={(v) => setServiceForm({ ...serviceForm, shortDescription: v })}
                  rows={2}
                />
                <TextAreaField
                  label="Full Description *"
                  value={serviceForm.fullDescription}
                  onChange={(v) => setServiceForm({ ...serviceForm, fullDescription: v })}
                  rows={3}
                />
                <TextAreaField
                  label="Deliverables (one per line)"
                  value={serviceForm.deliverables.join('\n')}
                  onChange={(v) =>
                    setServiceForm({
                      ...serviceForm,
                      deliverables: v
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  rows={3}
                />
                <InputField
                  label="Architecture Stack (comma-separated)"
                  value={serviceForm.architectureStack.join(', ')}
                  onChange={(v) =>
                    setServiceForm({
                      ...serviceForm,
                      architectureStack: v
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
                <ImageUploaderField
                  label="Preview Image"
                  value={serviceForm.previewImage}
                  onChange={(v) => setServiceForm({ ...serviceForm, previewImage: v })}
                />
                <div className="grid grid-cols-2 gap-3 items-center">
                  <InputField
                    label="Display Order"
                    type="number"
                    value={serviceForm.order}
                    onChange={(v) => setServiceForm({ ...serviceForm, order: Number(v) || 0 })}
                  />
                  <label className="inline-flex items-center gap-2 text-xs font-medium pt-5">
                    <input
                      type="checkbox"
                      checked={serviceForm.published}
                      onChange={(e) =>
                        setServiceForm({ ...serviceForm, published: e.target.checked })
                      }
                    />
                    Published
                  </label>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-[var(--accent)] cursor-pointer"
                >
                  {editingServiceId ? 'Update Service' : 'Save Service'}
                </button>
              </form>

              <div className="lg:col-span-6 space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#141413]">
                  Configured Services ({cms.services.length})
                </h2>
                {cms.services.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-xl bg-[#F2EFE9] border border-[#E3DFD7] p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="font-tabular text-xs text-[var(--accent)]">
                        {s.indexLabel}. · Order #{s.order} · {s.published ? 'Published' : 'Hidden'}
                      </p>
                      <h3 className="font-display text-base font-semibold text-[#141413]">
                        {s.title}
                      </h3>
                      <p className="text-xs text-[#5C5A55] mt-1">{s.shortDescription}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingServiceId(s.id);
                          const { id: _id, ...rest } = s;
                          setServiceForm(rest);
                        }}
                        aria-label={`Edit ${s.title}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await portfolioApi.deleteService(s.id);
                          await syncAll();
                          toast.success('Service deleted');
                        }}
                        aria-label={`Delete ${s.title}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SKILLS CRUD */}
          {activeTab === 'skills' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                onSubmit={handleSaveSkill}
                className="lg:col-span-5 rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-4 h-fit"
              >
                <h2 className="font-display text-xl font-semibold text-[#141413]">
                  {editingSkillId ? 'Edit Skill' : 'Add Skill'}
                </h2>
                <InputField
                  label="Skill Name *"
                  required
                  value={skillForm.name}
                  onChange={(v) => setSkillForm({ ...skillForm, name: v })}
                  placeholder="Distributed Systems"
                />
                <InputField
                  label="Category *"
                  required
                  value={skillForm.category}
                  onChange={(v) => setSkillForm({ ...skillForm, category: v })}
                />
                <div>
                  <label className="block text-xs font-medium text-[#141413] mb-1">
                    Proficiency: <span className="font-tabular">{skillForm.percentage}%</span>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={skillForm.percentage}
                    onChange={(e) =>
                      setSkillForm({ ...skillForm, percentage: Number(e.target.value) })
                    }
                    className="w-full accent-[var(--accent)]"
                  />
                </div>
                <InputField
                  label="Display Order"
                  type="number"
                  value={skillForm.order}
                  onChange={(v) => setSkillForm({ ...skillForm, order: Number(v) || 0 })}
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-[var(--accent)] cursor-pointer"
                >
                  {editingSkillId ? 'Update Skill' : 'Add Skill'}
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#141413]">
                  Skill Proficiency Matrix ({cms.skills.length})
                </h2>
                {cms.skills.map((sk) => (
                  <div
                    key={sk.id}
                    className="rounded-xl bg-[#F2EFE9] border border-[#E3DFD7] p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-sm font-semibold text-[#141413]">
                        <span>{sk.name}</span>
                        <span className="font-tabular text-[var(--accent)]">{sk.percentage}%</span>
                      </div>
                      <p className="text-xs text-[#5C5A55]">
                        {sk.category} · Order #{sk.order}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingSkillId(sk.id);
                          const { id: _id, ...rest } = sk;
                          setSkillForm(rest);
                        }}
                        aria-label={`Edit ${sk.name}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await portfolioApi.deleteSkill(sk.id);
                          await syncAll();
                          toast.success('Skill deleted');
                        }}
                        aria-label={`Delete ${sk.name}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BLOG CMS */}
          {activeTab === 'blog' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                onSubmit={handleSavePost}
                className="lg:col-span-7 rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold text-[#141413]">
                    {editingPostId ? 'Edit Article' : 'Compose Article'}
                  </h2>
                  {editingPostId && (
                    <button
                      type="button"
                      onClick={() => setEditingPostId(null)}
                      className="text-xs text-[var(--accent)] cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InputField
                    label="Article Title *"
                    required
                    value={postForm.title}
                    onChange={(v) => setPostForm({ ...postForm, title: v })}
                  />
                  <InputField
                    label="URL Slug (auto-generated if blank)"
                    value={postForm.slug}
                    onChange={(v) => setPostForm({ ...postForm, slug: v })}
                  />
                  <InputField
                    label="Category *"
                    required
                    value={postForm.category}
                    onChange={(v) => setPostForm({ ...postForm, category: v })}
                  />
                  <InputField
                    label="Read Time *"
                    required
                    value={postForm.readTime}
                    onChange={(v) => setPostForm({ ...postForm, readTime: v })}
                  />
                  <InputField
                    label="Publication Date (YYYY-MM-DD)"
                    required
                    value={postForm.publishedAt}
                    onChange={(v) => setPostForm({ ...postForm, publishedAt: v })}
                  />
                  <div>
                    <label className="block text-xs font-medium text-[#141413] mb-1">Status</label>
                    <select
                      value={postForm.status}
                      onChange={(e) =>
                        setPostForm({ ...postForm, status: e.target.value as 'published' | 'draft' })
                      }
                      className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141413]"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </div>

                <ImageUploaderField
                  label="Featured Image"
                  value={postForm.featuredImage}
                  onChange={(v) => setPostForm({ ...postForm, featuredImage: v, ogImage: v })}
                />

                <TextAreaField
                  label="Excerpt *"
                  value={postForm.excerpt}
                  onChange={(v) => setPostForm({ ...postForm, excerpt: v })}
                  rows={2}
                />

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-[#141413]">Article Body *</label>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setPostForm({ ...postForm, content: `${postForm.content}\n\n## Section Heading\n\n` })
                        }
                        className="px-2 py-1 rounded border border-[#E3DFD7] bg-[#FAF8F4] text-[11px] cursor-pointer"
                      >
                        + H2 Heading
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPostForm({ ...postForm, content: `${postForm.content}\n1. Key point\n2. Second point\n` })
                        }
                        className="px-2 py-1 rounded border border-[#E3DFD7] bg-[#FAF8F4] text-[11px] cursor-pointer"
                      >
                        + Numbered List
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={8}
                    required
                    value={postForm.content}
                    onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                    className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E3DFD7]">
                  <InputField
                    label="SEO Meta Title"
                    value={postForm.metaTitle}
                    onChange={(v) => setPostForm({ ...postForm, metaTitle: v })}
                  />
                  <InputField
                    label="SEO Meta Description"
                    value={postForm.metaDescription}
                    onChange={(v) => setPostForm({ ...postForm, metaDescription: v })}
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-[var(--accent)] cursor-pointer"
                >
                  {editingPostId ? 'Update Article' : 'Publish Article'}
                </button>
              </form>

              <div className="lg:col-span-5 space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#141413]">
                  Articles ({cms.blogPosts.length})
                </h2>
                {cms.blogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-xl bg-[#F2EFE9] border border-[#E3DFD7] p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[var(--accent)]">
                        {post.category} · {post.status} · {post.publishedAt}
                      </p>
                      <h3 className="font-display text-base font-semibold text-[#141413] mt-0.5">
                        {post.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPostId(post.id);
                          const { id: _id, ...rest } = post;
                          setPostForm(rest);
                        }}
                        aria-label={`Edit ${post.title}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await portfolioApi.deleteBlogPost(post.id);
                          await syncAll();
                          toast.success('Article deleted');
                        }}
                        aria-label={`Delete ${post.title}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TESTIMONIALS CRUD */}
          {activeTab === 'testimonials' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                onSubmit={handleSaveTestimonial}
                className="lg:col-span-5 rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-4 h-fit"
              >
                <h2 className="font-display text-xl font-semibold text-[#141413]">
                  {editingTestId ? 'Edit Testimonial' : 'Add Testimonial'}
                </h2>
                <InputField
                  label="Client Name *"
                  required
                  value={testForm.clientName}
                  onChange={(v) => setTestForm({ ...testForm, clientName: v })}
                />
                <InputField
                  label="Designation *"
                  required
                  value={testForm.designation}
                  onChange={(v) => setTestForm({ ...testForm, designation: v })}
                />
                <InputField
                  label="Company *"
                  required
                  value={testForm.companyName}
                  onChange={(v) => setTestForm({ ...testForm, companyName: v })}
                />
                <ImageUploaderField
                  label="Avatar Image (optional)"
                  value={testForm.avatarUrl}
                  onChange={(v) => setTestForm({ ...testForm, avatarUrl: v })}
                />
                <TextAreaField
                  label="Quote *"
                  value={testForm.quote}
                  onChange={(v) => setTestForm({ ...testForm, quote: v })}
                  rows={3}
                />
                <InputField
                  label="Measured Outcome"
                  value={testForm.outcome}
                  onChange={(v) => setTestForm({ ...testForm, outcome: v })}
                />
                <div className="grid grid-cols-2 gap-3 items-center">
                  <InputField
                    label="Display Order"
                    type="number"
                    value={testForm.order}
                    onChange={(v) => setTestForm({ ...testForm, order: Number(v) || 0 })}
                  />
                  <label className="inline-flex items-center gap-2 text-xs font-medium pt-5">
                    <input
                      type="checkbox"
                      checked={testForm.published}
                      onChange={(e) => setTestForm({ ...testForm, published: e.target.checked })}
                    />
                    Published
                  </label>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-[var(--accent)] cursor-pointer"
                >
                  {editingTestId ? 'Update Testimonial' : 'Add Testimonial'}
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#141413]">
                  Endorsements ({cms.testimonials.length})
                </h2>
                {cms.testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl bg-[#F2EFE9] border border-[#E3DFD7] p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[var(--accent)]">
                        {t.designation} · {t.companyName} · {t.published ? 'Published' : 'Draft'}
                      </p>
                      <h3 className="font-display text-base font-semibold text-[#141413]">
                        {t.clientName}
                      </h3>
                      <p className="text-xs text-[#5C5A55] mt-1">“{t.quote}”</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTestId(t.id);
                          const { id: _id, ...rest } = t;
                          setTestForm(rest);
                        }}
                        aria-label={`Edit ${t.clientName}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await portfolioApi.deleteTestimonial(t.id);
                          await syncAll();
                          toast.success('Testimonial deleted');
                        }}
                        aria-label={`Delete ${t.clientName}`}
                        className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CLIENT LOGOS & CATEGORIES */}
          {activeTab === 'logos' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await portfolioApi.createLogo(logoForm);
                      setLogoForm({
                        companyName: '',
                        logoUrl: '',
                        monogram: 'CO',
                        websiteUrl: '',
                        enabled: true,
                        order: cms.clientLogos.length + 1,
                      });
                      await syncAll();
                      toast.success('Client logo added');
                    } catch (err) {
                      toast.error(err instanceof Error ? err.message : 'Failed');
                    }
                  }}
                  className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-4"
                >
                  <h2 className="font-display text-xl font-semibold text-[#141413]">
                    Add Client Partner Logo
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <InputField
                        label="Company Name *"
                        required
                        value={logoForm.companyName}
                        onChange={(v) => setLogoForm({ ...logoForm, companyName: v })}
                      />
                    </div>
                    <InputField
                      label="Monogram (1-4 chars)"
                      required
                      value={logoForm.monogram}
                      onChange={(v) => setLogoForm({ ...logoForm, monogram: v.toUpperCase() })}
                    />
                  </div>
                  <ImageUploaderField
                    label="Logo Image (optional)"
                    value={logoForm.logoUrl}
                    onChange={(v) => setLogoForm({ ...logoForm, logoUrl: v })}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <InputField
                      label="Website URL"
                      value={logoForm.websiteUrl}
                      onChange={(v) => setLogoForm({ ...logoForm, websiteUrl: v })}
                    />
                    <InputField
                      label="Order"
                      type="number"
                      value={logoForm.order}
                      onChange={(v) => setLogoForm({ ...logoForm, order: Number(v) || 0 })}
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-[var(--accent)] cursor-pointer"
                  >
                    Add Client Logo
                  </button>
                </form>

                <div className="space-y-2.5">
                  {cms.clientLogos.map((logo) => (
                    <div
                      key={logo.id}
                      className="rounded-xl bg-[#F2EFE9] border border-[#E3DFD7] p-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-lg bg-[#FAF8F4] border border-[#E3DFD7] flex items-center justify-center font-display text-xs font-bold">
                          {logo.monogram}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#141413]">{logo.companyName}</p>
                          <p className="text-xs text-[#5C5A55]">
                            Order #{logo.order} · {logo.enabled ? 'Enabled' : 'Disabled'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            const { id: _id, ...rest } = logo;
                            await portfolioApi.updateLogo(logo.id, { ...rest, enabled: !logo.enabled });
                            await syncAll();
                          }}
                          className="px-3 py-1.5 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] text-xs cursor-pointer"
                        >
                          {logo.enabled ? 'Disable' : 'Enable'}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await portfolioApi.deleteLogo(logo.id);
                            await syncAll();
                          }}
                          aria-label={`Delete ${logo.companyName}`}
                          className="p-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-4">
                  <h2 className="font-display text-xl font-semibold text-[#141413]">
                    Categories
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="sm:col-span-2">
                      <InputField
                        label="Category Name"
                        value={newCategoryName}
                        onChange={setNewCategoryName}
                        placeholder="AI Infrastructure"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#141413] mb-1">Type</label>
                      <select
                        value={newCategoryType}
                        onChange={(e) => setNewCategoryType(e.target.value as 'project' | 'blog')}
                        className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-2.5 py-2 text-sm"
                      >
                        <option value="project">Project</option>
                        <option value="blog">Blog</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!newCategoryName.trim()) return;
                      await portfolioApi.createCategory({
                        name: newCategoryName.trim(),
                        type: newCategoryType,
                      });
                      setNewCategoryName('');
                      await syncAll();
                      toast.success('Category added');
                    }}
                    className="w-full py-2 rounded-lg bg-[#141413] text-white text-xs font-medium hover:bg-[var(--accent)] cursor-pointer"
                  >
                    Add Category
                  </button>

                  <div className="space-y-2 pt-3 border-t border-[#E3DFD7]">
                    {cms.categories.map((cat) => (
                      <div
                        key={cat.id}
                        className="flex items-center justify-between rounded-lg bg-[#FAF8F4] border border-[#E3DFD7] px-3 py-2 text-xs"
                      >
                        <span>
                          <strong className="text-[#141413]">{cat.name}</strong> ·{' '}
                          <span className="text-[#5C5A55]">{cat.type}</span>
                        </span>
                        <button
                          type="button"
                          onClick={async () => {
                            await portfolioApi.deleteCategory(cat.id);
                            await syncAll();
                          }}
                          aria-label={`Delete ${cat.name}`}
                          className="text-[#5C5A55] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* INQUIRIES INBOX */}
          {activeTab === 'messages' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-semibold text-[#141413]">
                  Contact Inquiries ({filteredMessages.length})
                </h2>
                <div className="flex items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#E3DFD7] rounded-lg">
                  {(['all', 'unread', 'read', 'archived'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setMsgFilter(status)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize cursor-pointer ${
                        msgFilter === status ? 'bg-[#141413] text-white' : 'text-[#5C5A55]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {filteredMessages.length === 0 ? (
                <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-12 text-center text-sm text-[#5C5A55]">
                  No inquiries in this view.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#5C5A55] mb-1">
                            <span className="font-medium text-[var(--accent)] uppercase">
                              {msg.status}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-tabular">{msg.createdAt.slice(0, 16).replace('T', ' ')}</span>
                            <span aria-hidden="true">·</span>
                            <span>{msg.budget}</span>
                          </div>
                          <h3 className="font-display text-lg font-semibold text-[#141413]">
                            {msg.subject}
                          </h3>
                          <p className="text-xs text-[#5C5A55] mt-0.5">
                            {msg.fullName} · {msg.email} · {msg.phone}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {msg.status !== 'read' && (
                            <button
                              type="button"
                              onClick={async () => {
                                await portfolioApi.updateMessageStatus(msg.id, 'read');
                                await syncAll();
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] text-xs font-medium hover:border-[var(--accent)] cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Mark Read</span>
                            </button>
                          )}
                          {msg.status !== 'archived' && (
                            <button
                              type="button"
                              onClick={async () => {
                                await portfolioApi.updateMessageStatus(msg.id, 'archived');
                                await syncAll();
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] text-xs font-medium hover:border-[var(--accent)] cursor-pointer"
                            >
                              <Archive className="w-3.5 h-3.5" />
                              <span>Archive</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={async () => {
                              await portfolioApi.deleteMessage(msg.id);
                              await syncAll();
                              toast.success('Inquiry deleted');
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] text-xs font-medium hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-[#141413] leading-relaxed bg-[#FAF8F4] border border-[#E3DFD7] rounded-xl p-4">
                        {msg.message}
                      </p>
                      <p className="text-[11px] font-tabular text-[#5C5A55]">
                        {msg.notificationLog}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function AdminPage() {
  return (
    <>
      <DocumentMeta title="Admin CMS — Md Belal Hossain" />
      <AdminAuthGate>
        <AdminDashboardContent />
      </AdminAuthGate>
    </>
  );
}
