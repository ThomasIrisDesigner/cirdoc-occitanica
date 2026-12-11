import { Navigate, Outlet, Route, Routes } from 'react-router-dom'

import { PrototypeLayout } from '@/components/features/PrototypeLayout'
import { INSTITUTION_SLUGS } from '@/lib/prototypeRoutes'
import { DesignSystem } from '@/pages/DesignSystem'
import { Integration } from '@/pages/Integration'
import { PhonePreview } from '@/pages/PhonePreview'
import { Prototype } from '@/pages/Prototype'
import OccitanicaSitemap from '@/wireframes/Occitanica_Sitemap_V3'

function PrototypeChrome() {
  return (
    <PrototypeLayout>
      <Outlet />
    </PrototypeLayout>
  )
}

export function App() {
  return (
    <Routes>
      <Route
        path="/design-system"
        element={
          <PrototypeLayout alwaysDesktop>
            <DesignSystem />
          </PrototypeLayout>
        }
      />

      <Route
        path="/integration"
        element={
          <PrototypeLayout alwaysDesktop>
            <Integration />
          </PrototypeLayout>
        }
      />

      <Route
        path="/telephone"
        element={
          <PrototypeLayout alwaysDesktop>
            <PhonePreview />
          </PrototypeLayout>
        }
      />

      <Route
        path="/sitemap"
        element={
          <PrototypeLayout alwaysDesktop>
            <OccitanicaSitemap />
          </PrototypeLayout>
        }
      />

      <Route element={<PrototypeChrome />}>
        <Route path="/" element={<Prototype />} />
        <Route path="/home-ancienne" element={<Prototype />} />
        <Route path="/home-b" element={<Prototype />} />
        <Route path="/home-c" element={<Prototype />} />
        <Route path="/home-d" element={<Prototype />} />
        <Route path="/menu" element={<Prototype />} />
        <Route path="/collections" element={<Prototype />} />
        <Route path="/collections/:slug" element={<Prototype />} />
        <Route path="/articles/presentation-des-collections" element={<Prototype />} />
        <Route path="/recherche" element={<Prototype />} />
        <Route path="/derniers-articles" element={<Prototype />} />
        {INSTITUTION_SLUGS.map((slug) => (
          <Route key={slug} path={`/${slug}`} element={<Prototype />} />
        ))}
        <Route path="/article" element={<Navigate to="/espaces/musique/boha" replace />} />
        <Route path="/espaces/:espace" element={<Prototype />} />
        <Route path="/espaces/:espace/:slug" element={<Prototype />} />
        <Route path="/territoires/:territoire" element={<Prototype />} />
        <Route path="/dossiers/:slug" element={<Prototype />} />
      </Route>

      <Route path="/prototype" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
