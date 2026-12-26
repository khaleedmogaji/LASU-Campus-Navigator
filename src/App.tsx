import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import MapPage from './components/MapPage';
import AdminLoginPage from './components/admin/AdminLoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminDashboardBuildings from './components/admin/AdminDashboardBuildings';
import AddNewBuilding from './components/admin/AddNewBuilding';
import EditBuilding from './components/admin/EditBuilding';
import AdminDashboardAnalytics from './components/admin/AdminDashboardAnalytics';
import AdminDashboardSettings from './components/admin/AdminDashboardSettings';
import Overview from './components/admin/Overview';
import NotFound from './components/NotFound';
import { SafetyInfoModal } from './components/SafetyInfoModal';
import { WelcomeBackModal } from './components/WelcomeBackModal';
import { db, collection, onSnapshot, query } from './firebase';
import { POI } from './types';
import { cn } from './lib/utils';
import type { MapStyle } from './components/Map';
import { NavigationProvider } from './context/NavigationContext';

// Icons
import { Layers, Navigation } from 'lucide-react';
import { getDistance } from './lib/pathNetwork';

// Custom Hooks
import { useSearch } from './hooks/useSearch';
import { useLocation } from './hooks/useLocation';
import { useRouting } from './hooks/useRouting';
import { useVoiceNavigation } from './hooks/useVoiceNavigation';

// Modular UI Components
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { StatusBadge } from './components/StatusBadge';
import { NavigationCard } from './components/NavigationCard';
import { RouteDirectionsDrawer } from './components/RouteDirectionsDrawer';
import { RoutePlannerPanel } from './components/RoutePlannerPanel';
import { MobileBottomSheet, SheetSnap } from './components/MobileBottomSheet';
import { HomePanelContent } from './components/HomePanelContent';

// Lazy loaded heavy components
const CampusMap = React.lazy(() => import('./components/Map').then(m => ({ default: m.CampusMap })));
const CampusAssistant = React.lazy(() => import('./components/CampusAssistant').then(m => ({ default: m.CampusAssistant })));
const WelcomeScreen = React.lazy(() => import('./components/WelcomeScreen').then(m => ({ default: m.WelcomeScreen })));

import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_POIS } from './data/initialPois';
import { overridePoiData } from './utils/poi';

const LAYER_PREVIEWS = [
  { id: 'voyager' as MapStyle, label: 'CARTO Voyager', desc: 'OpenStreetMap (CARTO Voyager)', bg: 'from-sky-400 via-sky-300 to-emerald-200' },
  { id: 'osm' as MapStyle, label: 'OSM', desc: 'Pedestrian pathways', bg: 'from-sky-200 to-zinc-200' }
] as const;

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/login" element={<AdminLoginPage />} />
        <Route path="/map" element={<MapPage />} />

        <Route
          path="/admin/"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<Overview />} />
          <Route path="buildings" element={<AdminDashboardBuildings />} />
          <Route path="buildings/new" element={<AddNewBuilding />} />
          <Route path="buildings/:id/edit" element={<EditBuilding />} />
          <Route path="analytics" element={<AdminDashboardAnalytics />} />
          <Route path="settings" element={<AdminDashboardSettings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  );
}
