import { LeadPipeline } from '@/modules/crm'

export const metadata = {
  title: 'CRM Pipeline | hub-automacao',
  description: 'Gestão de contatos e conversões',
}

export default function CrmPage() {
  return (
    <div className="h-screen w-full">
      <LeadPipeline />
    </div>
  )
}
