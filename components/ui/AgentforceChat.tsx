'use client'

import { useEffect } from 'react'

// =======================
//   FIX DE TYPESCRIPT
// =======================
declare global {
  interface Window {
    __SARKANY_ESW_LOADED__?: boolean
    embeddedservice_bootstrap?: {
      settings?: {
        language?: string
        hideChatButtonOnLoad?: boolean
        chatButtonPosition?: string
      }
      init?: (
        orgId: string,
        depName: string,
        url: string,
        options: { scrt2URL: string }
      ) => void
      utilAPI?: {
        launchChat?: () => void
      }
    }
  }
}

export default function AgentforceChat() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Evitar cargas duplicadas
    if (window.__SARKANY_ESW_LOADED__) return
    window.__SARKANY_ESW_LOADED__ = true

    const bootstrapScript = document.createElement('script')
    bootstrapScript.src =
      'https://sarkany.my.site.com/ESWAgentforceSarkany1768332702039/assets/js/bootstrap.min.js'
    bootstrapScript.type = 'text/javascript'

    bootstrapScript.onload = () => {
      try {
        const esw = window.embeddedservice_bootstrap
        if (!esw) {
          console.error('No se encontró embeddedservice_bootstrap')
          return
        }

        // Configuración
        esw.settings = esw.settings || {}
        esw.settings.language = 'es_MX'
        esw.settings.hideChatButtonOnLoad = true
        esw.settings.chatButtonPosition = '25px,-9999px' // esconder launcher original

        // Inicializar (NUEVA REST)
        esw.init?.(
          '00Da500001QRvxI',
          'Agentforce_Sarkany',
          'https://sarkany.my.site.com/ESWAgentforceSarkany1768332702039',
          {
            scrt2URL: 'https://sarkany.my.salesforce-scrt.com'
          }
        )
      } catch (err) {
        console.error('Error inicializando ESW:', err)
      }
    }

    document.body.appendChild(bootstrapScript)
  }, [])

  // Sidebar donde se montará el chat
  return (
    <>
      <div id="agentforce-sidebar"></div>

      <style jsx global>{`
        /* ==== SIDEBAR ==== */
        #agentforce-sidebar {
          position: fixed;
          top: 0;
          right: 0;
          width: 380px;
          height: 100vh;
          background: #fff;
          border-left: 1px solid #ddd;
          z-index: 9999;
          overflow: hidden;

          transform: translateX(100%);
          opacity: 0;
          transition: all 0.45s ease;
        }

        /* Sidebar abierto */
        body.esw-open #agentforce-sidebar {
          transform: translateX(0%);
          opacity: 1;
        }

        /* Ajustar iframe del chat */
        #agentforce-sidebar iframe,
        #agentforce-sidebar .embeddedMessagingFrame {
          width: 100% !important;
          height: 100% !important;
          border: none !important;
        }

        /* Ocultar launcher original */
        #embeddedMessagingLauncher {
          display: none !important;
        }
      `}</style>
    </>
  )
}
