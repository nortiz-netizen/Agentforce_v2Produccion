'use client'

import { useEffect } from 'react'

// =======================
//  TIPADO GLOBAL
// =======================
declare global {
  interface Window {
    embeddedservice_bootstrap?: {
      settings?: {
        language?: string
      }
      init?: (
        orgId: string,
        depName: string,
        siteUrl: string,
        options: { scrt2URL: string }
      ) => void
    }
  }
}

export default function AgentforceChat() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // 🔒 evitar cargar el script dos veces
    if (document.getElementById('esw-bootstrap')) return

    // función EXACTA del snippet
    const initEmbeddedMessaging = () => {
      try {
        const esw = window.embeddedservice_bootstrap
        if (!esw) {
          console.error('embeddedservice_bootstrap no disponible')
          return
        }

        esw.settings = esw.settings || {}
        esw.settings.language = 'es_MX'

        esw.init?.(
          '00Da500001QRvxI',
          'Agentforce_Sarkany',
          'https://sarkany.my.site.com/ESWAgentforceSarkany1768332702039',
          {
            scrt2URL: 'https://sarkany.my.salesforce-scrt.com'
          }
        )
      } catch (err) {
        console.error('Error loading Embedded Messaging:', err)
      }
    }

    // cargar bootstrap igual que el snippet
    const script = document.createElement('script')
    script.id = 'esw-bootstrap'
    script.src =
      'https://sarkany.my.site.com/ESWAgentforceSarkany1768332702039/assets/js/bootstrap.min.js'
    script.type = 'text/javascript'
    script.onload = initEmbeddedMessaging

    document.body.appendChild(script)
  }, [])

  return null
}
