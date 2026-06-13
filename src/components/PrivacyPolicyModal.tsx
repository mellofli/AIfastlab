import { X, Shield } from "lucide-react";

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity" 
      id="privacy-policy-overlay"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="bg-brand-deep border border-brand-card/90 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 space-y-6 relative shadow-2xl"
        id="privacy-policy-container"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/5 transition cursor-pointer"
          aria-label="Fechar política de privacidade"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-brand-card/30 pb-4">
          <div className="w-10 h-10 rounded-lg bg-brand-cyan/15 flex items-center justify-center text-brand-cyan">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-display font-semibold text-white">Política de Privacidade</h3>
            <p className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">Compromisso com privacidade · AI FAST LAB Ltda.</p>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
          <p>
            A <strong>AI FAST LAB Ltda.</strong> valoriza a segurança, privacidade e confidencialidade das informações de seus clientes e parceiros operacionais. Esta Política detalha nossas boas práticas de privacidade e segurança da informação, em inteira consonância com as diretrizes e princípios do <strong>Tratamento de dados orientado pela LGPD</strong> (Lei Geral de Proteção de Dados - Lei nº 13.709/2018).
          </p>

          <div className="space-y-2">
            <h4 className="font-display font-semibold text-white text-sm">1. Dos Dados Que Coletamos</h4>
            <p>
              Ao interagir com nosso site, por meio do acionamento de canais de contato, e-mail direto ou agendamentos, podemos processar dados básicos de identificação voluntariamente fornecidos pelo titular, incluindo:
            </p>
            <ul className="list-disc list-inside pl-2 space-y-1 text-gray-400 text-xs">
              <li>Nome do Representante e Cargo;</li>
              <li>Razão Social e Setor de Atuação da Empresa;</li>
              <li>E-mail Corporativo e WhatsApp direto para contato;</li>
              <li>Mensagem de contextualização de desafios operacionais de negócio.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-semibold text-white text-sm">2. Finalidade do Tratamento</h4>
            <p>
              A coleta e processamento de informações corporativas destinam-se única e exclusivamente às seguintes finalidades de legítimo interesse comercial:
            </p>
            <ul className="list-disc list-inside pl-2 space-y-1 text-gray-400 text-xs">
              <li>Mapeamento estrutural de gargalos em processos corporativos para posterior diagnóstico;</li>
              <li>Envio de propostas e modelagem inicial de faturamento de alocações;</li>
              <li>Comunicação e agendamento de sessões com engenheiros de processos da AI Fast Lab;</li>
              <li>Manutenção de relacionamento institucional de nossa consultoria especializada.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-semibold text-white text-sm">3. Base Legal de Tratamento (LGPD)</h4>
            <p>
              Em conformidade com o Artigo 7º da LGPD, o tratamento é legitimado pelo <strong>Consentimento do Titular</strong> (inciso I) e pela legítima expectativa de <strong>Legítimo Interesse do Controlador</strong> (inciso IX) para viabilizar o fornecimento adequado de serviços de engenharia e consultoria empresarial.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-semibold text-white text-sm">4. Direitos do Titular de Dados</h4>
            <p>
              O titular poderá, a qualquer tempo, entrar em contato conosco pelo e-mail <strong>info@aifastlab.site</strong> para exercer seus direitos legais previstos no Artigo 18 da LGPD, que incluem de forma irrestrita:
            </p>
            <ul className="list-disc list-inside pl-2 space-y-1 text-gray-400 text-xs">
              <li>Confirmação da existência e acesso aos dados pessoais tratados;</li>
              <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>Revogação do consentimento concedido e eliminação definitiva de seus registros corporativos de nossas bases.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-semibold text-white text-sm">5. Compartilhamento e Segurança</h4>
            <p>
              A <strong>AI FAST LAB Ltda.</strong> assume o compromisso de nunca comercializar, transferir ou conceder acesso aos seus dados cadastrais para terceiros sem autorização prévia por escrito. Adotamos medidas técnicas, administrativas e operacionais razoáveis para reduzir riscos de acesso indevido, perda, alteração ou divulgação não autorizada de informações.
            </p>
          </div>

          <p className="text-[11px] text-gray-400 border-t border-brand-card/25 pt-3">
            Última atualização: Junho de 2026. Em caso de dúvidas, contate nosso encarregado no endereço: <a href="mailto:info@aifastlab.site" className="text-brand-cyan hover:underline">info@aifastlab.site</a>.
          </p>
        </div>

        {/* Footer actions */}
        <div className="flex justify-end pt-2 border-t border-brand-card/30">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-brand-card text-white hover:bg-brand-card/75 transition cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
