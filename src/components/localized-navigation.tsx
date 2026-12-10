"use client";
import type { ComponentProps } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Pagination as RegistryPagination, PaginationLink, PaginationEllipsis as RegistryPaginationEllipsis } from './ui/pagination.js';
import { Breadcrumb as RegistryBreadcrumb, BreadcrumbEllipsis as RegistryBreadcrumbEllipsis } from './ui/breadcrumb.js';
import { SidebarTrigger as RegistrySidebarTrigger, SidebarRail as RegistrySidebarRail } from './ui/sidebar.js';
import { useI18n } from '../i18n.js';
export function Pagination(props:ComponentProps<typeof RegistryPagination>) { const {t,direction}=useI18n(); return <RegistryPagination dir={direction} aria-label={t('pagination.label')} {...props} />; }
export function PaginationPrevious({children,...props}:ComponentProps<typeof PaginationLink>) { const {t}=useI18n(); return <PaginationLink size="default" aria-label={t('pagination.previousLabel')} {...props}>{children ?? <><ChevronLeft aria-hidden /><span>{t('pagination.previous')}</span></>}</PaginationLink>; }
export function PaginationNext({children,...props}:ComponentProps<typeof PaginationLink>) { const {t}=useI18n(); return <PaginationLink size="default" aria-label={t('pagination.nextLabel')} {...props}>{children ?? <><span>{t('pagination.next')}</span><ChevronRight aria-hidden /></>}</PaginationLink>; }
export function PaginationEllipsis(props:ComponentProps<typeof RegistryPaginationEllipsis>) { return <RegistryPaginationEllipsis {...props} />; }
export function Breadcrumb(props:ComponentProps<typeof RegistryBreadcrumb>) { const {t,direction}=useI18n(); return <RegistryBreadcrumb dir={direction} aria-label={t('breadcrumb.label')} {...props} />; }
export function BreadcrumbEllipsis(props:ComponentProps<typeof RegistryBreadcrumbEllipsis>) { return <RegistryBreadcrumbEllipsis {...props} />; }
export function SidebarTrigger(props:ComponentProps<typeof RegistrySidebarTrigger>) { const {t}=useI18n(); return <RegistrySidebarTrigger aria-label={t('sidebar.toggle')} {...props} />; }
export function SidebarRail(props:ComponentProps<typeof RegistrySidebarRail>) { const {t}=useI18n(); return <RegistrySidebarRail aria-label={t('sidebar.toggle')} title={t('sidebar.toggle')} {...props} />; }
