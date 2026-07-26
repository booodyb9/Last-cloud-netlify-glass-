import { createCrudService } from './crudService';
import type {
  Faq, Testimonial, Service, ProcessStep, Feature, HeroSlide, TrustedPartner, BlogPost, Project,
  ProjectTimelineStat, EfficiencyStat, MaintenanceTip,
} from '../types';

export const faqsService = createCrudService<Faq>('faqs');
export const testimonialsService = createCrudService<Testimonial>('testimonials');
export const servicesService = createCrudService<Service>('services');
export const processStepsService = createCrudService<ProcessStep>('process_steps');
export const featuresService = createCrudService<Feature>('features');
export const heroSlidesService = createCrudService<HeroSlide>('hero_slides');
export const trustedPartnersService = createCrudService<TrustedPartner>('trusted_partners');
export const blogPostsService = createCrudService<BlogPost>('blog_posts');
export const projectsService = createCrudService<Project>('projects');
export const projectTimelineStatsService = createCrudService<ProjectTimelineStat>('project_timeline_stats');
export const efficiencyStatsService = createCrudService<EfficiencyStat>('efficiency_stats');
export const maintenanceTipsService = createCrudService<MaintenanceTip>('maintenance_tips');
