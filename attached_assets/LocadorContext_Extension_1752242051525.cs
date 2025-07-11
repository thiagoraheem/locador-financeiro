using Locador.Model;
using Locador.Model.entity;
using Locador.Model.vo;
using Microsoft.EntityFrameworkCore;

namespace Locador.Service.Context;

public partial class LocadorContext : DbContext
{
	#region Tables
	public virtual DbSet<tbl_AccountsPayable> tbl_AccountsPayable { get; set; }

	public virtual DbSet<tbl_AccountsPayablePayment> tbl_AccountsPayablePayment { get; set; }

	public virtual DbSet<tbl_AccountsReceivable> tbl_AccountsReceivable { get; set; }

	public virtual DbSet<tbl_AccountsReceivableDocumentType> tbl_AccountsReceivableDocumentType { get; set; }

	public virtual DbSet<tbl_AccountsReceivablePayment> tbl_AccountsReceivablePayment { get; set; }

	public virtual DbSet<tbl_Allocations> tbl_Allocations { get; set; }

	public virtual DbSet<tbl_AllocationsReceivable> tbl_AllocationsReceivable { get; set; }

	public virtual DbSet<tbl_ArquivoPDF> tbl_ArquivoPDF { get; set; }

	public virtual DbSet<tbl_ArquivoPDFTipo> tbl_ArquivoPDFTipo { get; set; }

	public virtual DbSet<tbl_ArquivoPDF_Signatarios> tbl_ArquivoPDF_Signatarios { get; set; }

	public virtual DbSet<tbl_AuditorLogin> tbl_AuditorLogin { get; set; }

	public virtual DbSet<tbl_Bairros> tbl_Bairros { get; set; }

	public virtual DbSet<tbl_Banco> tbl_Banco { get; set; }

	public virtual DbSet<tbl_Boleto> tbl_Boleto { get; set; }

	public virtual DbSet<tbl_BoletoAlteracao> tbl_BoletoAlteracao { get; set; }

	public virtual DbSet<tbl_Categorias> tbl_Categorias { get; set; }

	public virtual DbSet<tbl_CentersManager> tbl_CentersManager { get; set; }

	public virtual DbSet<tbl_Cep> tbl_Cep { get; set; }

	public virtual DbSet<tbl_ChartOfAccounts> tbl_ChartOfAccounts { get; set; }

	public virtual DbSet<tbl_Checklist> tbl_Checklist { get; set; }

	public virtual DbSet<tbl_Checklist_Header> tbl_Checklist_Header { get; set; }

	public virtual DbSet<tbl_Checklist_Item> tbl_Checklist_Item { get; set; }

	public virtual DbSet<tbl_Checklist_Item_Grupo> tbl_Checklist_Item_Grupo { get; set; }

	public virtual DbSet<tbl_Checklist_Registro> tbl_Checklist_Registro { get; set; }

	public virtual DbSet<tbl_Checklist_Registro_Arquivos> tbl_Checklist_Registro_Arquivos { get; set; }

	public virtual DbSet<tbl_Checklist_Tipo> tbl_Checklist_Tipo { get; set; }

	public virtual DbSet<tbl_Cidade> tbl_Cidade { get; set; }

	public virtual DbSet<tbl_ClienteSituacaoCadastralTipos> tbl_ClienteSituacaoCadastralTipos { get; set; }

	public virtual DbSet<tbl_Clientes> tbl_Clientes { get; set; }

	public virtual DbSet<tbl_ClientesContas> tbl_ClientesContas { get; set; }

	public virtual DbSet<tbl_ClientesContatos> tbl_ClientesContatos { get; set; }

	public virtual DbSet<tbl_ClientesContatosObras> tbl_ClientesContatosObras { get; set; }

	public virtual DbSet<tbl_ClientesEmpresas> tbl_ClientesEmpresas { get; set; }

	public virtual DbSet<tbl_ClientesOcorrencias> tbl_ClientesOcorrencias { get; set; }

	public virtual DbSet<tbl_Clientes_LOG> tbl_Clientes_LOG { get; set; }

	public virtual DbSet<tbl_Comissao> tbl_Comissao { get; set; }

	public virtual DbSet<tbl_ComissaoMeta> tbl_ComissaoMeta { get; set; }

	public virtual DbSet<tbl_ComissaoMetaVendedor> tbl_ComissaoMetaVendedor { get; set; }

	public virtual DbSet<tbl_ComissaoPagamento> tbl_ComissaoPagamento { get; set; }

	public virtual DbSet<tbl_ComissaoParametros> tbl_ComissaoParametros { get; set; }

	public virtual DbSet<tbl_ComissaoParametrosTipo> tbl_ComissaoParametrosTipo { get; set; }

	public virtual DbSet<tbl_ComissaoPercentual> tbl_ComissaoPercentual { get; set; }

	public virtual DbSet<tbl_ComissaoPercentualFaturas> tbl_ComissaoPercentualFaturas { get; set; }

	public virtual DbSet<tbl_ComissaoResumo> tbl_ComissaoResumo { get; set; }

	public virtual DbSet<tbl_CommissionInvoices> tbl_CommissionInvoices { get; set; }

	public virtual DbSet<tbl_CommissionPaymentType> tbl_CommissionPaymentType { get; set; }

	public virtual DbSet<tbl_CommissionPaymentVendor> tbl_CommissionPaymentVendor { get; set; }

	public virtual DbSet<tbl_CommissionPaymentVendorDetails> tbl_CommissionPaymentVendorDetails { get; set; }

	public virtual DbSet<tbl_CommissionSummary> tbl_CommissionSummary { get; set; }

	public virtual DbSet<tbl_CommissionSummaryDetails> tbl_CommissionSummaryDetails { get; set; }

	public virtual DbSet<tbl_CommissionTarget> tbl_CommissionTarget { get; set; }

	public virtual DbSet<tbl_CommissionTransactionType> tbl_CommissionTransactionType { get; set; }

	public virtual DbSet<tbl_CommissionTransactionTypeHist> tbl_CommissionTransactionTypeHist { get; set; }

	public virtual DbSet<tbl_CommissionType> tbl_CommissionType { get; set; }

	public virtual DbSet<tbl_CompanyRepresentatives> tbl_CompanyRepresentatives { get; set; }

	public virtual DbSet<tbl_Conferencia> tbl_Conferencia { get; set; }

	public virtual DbSet<tbl_Configuracao> tbl_Configuracao { get; set; }

	public virtual DbSet<tbl_ConsolidadoInadimplencia> tbl_ConsolidadoInadimplencia { get; set; }

	public virtual DbSet<tbl_Conta> tbl_Conta { get; set; }

	public virtual DbSet<tbl_Contrato> tbl_Contrato { get; set; }

	public virtual DbSet<tbl_ContratoLocacao> tbl_ContratoLocacao { get; set; }

	public virtual DbSet<tbl_ContratoValoresIndenizacao> tbl_ContratoValoresIndenizacao { get; set; }

	public virtual DbSet<tbl_Contratos> tbl_Contratos { get; set; }

	public virtual DbSet<tbl_CostCenters> tbl_CostCenters { get; set; }

	public virtual DbSet<tbl_EmailCopia> tbl_EmailCopia { get; set; }

	public virtual DbSet<tbl_EmailsEnviados> tbl_EmailsEnviados { get; set; }

	public virtual DbSet<tbl_EmailsTipoReferencia> tbl_EmailsTipoReferencia { get; set; }

	public virtual DbSet<tbl_EmailsTipos> tbl_EmailsTipos { get; set; }

	public virtual DbSet<tbl_Embarque> tbl_Embarque { get; set; }

	public virtual DbSet<tbl_EmbarqueItem> tbl_EmbarqueItem { get; set; }

	public virtual DbSet<tbl_EmbarqueItemEntregue> tbl_EmbarqueItemEntregue { get; set; }

	public virtual DbSet<tbl_Empresa> tbl_Empresa { get; set; }

	public virtual DbSet<tbl_EmpresaTipoLocacao> tbl_EmpresaTipoLocacao { get; set; }

	public virtual DbSet<tbl_Entrada> tbl_Entrada { get; set; }

	public virtual DbSet<tbl_EntradaItens> tbl_EntradaItens { get; set; }

	public virtual DbSet<tbl_Estado> tbl_Estado { get; set; }

	public virtual DbSet<tbl_Estoque> tbl_Estoque { get; set; }

	public virtual DbSet<tbl_EstoqueLocalizacao> tbl_EstoqueLocalizacao { get; set; }

	public virtual DbSet<tbl_EstoqueSerial> tbl_EstoqueSerial { get; set; }

	public virtual DbSet<tbl_FINCardType> tbl_FINCardType { get; set; }

	public virtual DbSet<tbl_FINCategorias> tbl_FINCategorias { get; set; }

	public virtual DbSet<tbl_FINConciliacaoMensal> tbl_FINConciliacaoMensal { get; set; }

	public virtual DbSet<tbl_FINFavorecido> tbl_FINFavorecido { get; set; }

	public virtual DbSet<tbl_FINFormaPagamento> tbl_FINFormaPagamento { get; set; }

	public virtual DbSet<tbl_FINFormaPagamentoTaxas> tbl_FINFormaPagamentoTaxas { get; set; }

	public virtual DbSet<tbl_FINGrupoCategoria> tbl_FINGrupoCategoria { get; set; }

	public virtual DbSet<tbl_FINLancamentos> tbl_FINLancamentos { get; set; }

	public virtual DbSet<tbl_FINSaldoDia> tbl_FINSaldoDia { get; set; }

	public virtual DbSet<tbl_FINTransferencia> tbl_FINTransferencia { get; set; }

	public virtual DbSet<tbl_FinancialResults> tbl_FinancialResults { get; set; }

	public virtual DbSet<tbl_FormaPgto> tbl_FormaPgto { get; set; }

	public virtual DbSet<tbl_Fornecedor> tbl_Fornecedor { get; set; }

	public virtual DbSet<tbl_Funcao> tbl_Funcao { get; set; }

	public virtual DbSet<tbl_Funcionarios> tbl_Funcionarios { get; set; }

	public virtual DbSet<tbl_Locacao> tbl_Locacao { get; set; }

	public virtual DbSet<tbl_LocacaoComentarios> tbl_LocacaoComentarios { get; set; }

	public virtual DbSet<tbl_LocacaoContrato> tbl_LocacaoContrato { get; set; }

	public virtual DbSet<tbl_LocacaoContratoAditivo> tbl_LocacaoContratoAditivo { get; set; }

	public virtual DbSet<tbl_LocacaoEstorno> tbl_LocacaoEstorno { get; set; }

	public virtual DbSet<tbl_LocacaoEstornoItens> tbl_LocacaoEstornoItens { get; set; }

	public virtual DbSet<tbl_LocacaoItem> tbl_LocacaoItem { get; set; }

	public virtual DbSet<tbl_LocacaoItens> tbl_LocacaoItens { get; set; }

	public virtual DbSet<tbl_LocacaoItensComentarios> tbl_LocacaoItensComentarios { get; set; }

	public virtual DbSet<tbl_LocacaoMotivoCancelamento> tbl_LocacaoMotivoCancelamento { get; set; }

	public virtual DbSet<tbl_LocacaoNF> tbl_LocacaoNF { get; set; }

	public virtual DbSet<tbl_LocacaoNFItem> tbl_LocacaoNFItem { get; set; }

	public virtual DbSet<tbl_LocacaoPedido> tbl_LocacaoPedido { get; set; }

	public virtual DbSet<tbl_LocacaoPedidoItem> tbl_LocacaoPedidoItem { get; set; }

	public virtual DbSet<tbl_LocacaoSeparacaoMaterial> tbl_LocacaoSeparacaoMaterial { get; set; }

	public virtual DbSet<tbl_LocacaoTabelaPreco> tbl_LocacaoTabelaPreco { get; set; }

	public virtual DbSet<tbl_LocacaoTabelaPrecoItem> tbl_LocacaoTabelaPrecoItem { get; set; }

	public virtual DbSet<tbl_LocacaoTermoDevolucao> tbl_LocacaoTermoDevolucao { get; set; }

	public virtual DbSet<tbl_LocacaoTermoDevolucaoItem> tbl_LocacaoTermoDevolucaoItem { get; set; }

	public virtual DbSet<tbl_LocacaoTermoEntrega> tbl_LocacaoTermoEntrega { get; set; }

	public virtual DbSet<tbl_LocacaoTermoEntregaItem> tbl_LocacaoTermoEntregaItem { get; set; }

	public virtual DbSet<tbl_Manutencao> tbl_Manutencao { get; set; }

	public virtual DbSet<tbl_ManutencaoCausa> tbl_ManutencaoCausa { get; set; }

	public virtual DbSet<tbl_ManutencaoInformeReembolso> tbl_ManutencaoInformeReembolso { get; set; }

	public virtual DbSet<tbl_ManutencaoInformeReembolsoComentarios> tbl_ManutencaoInformeReembolsoComentarios { get; set; }

	public virtual DbSet<tbl_ManutencaoInformeReembolsoItens> tbl_ManutencaoInformeReembolsoItens { get; set; }

	public virtual DbSet<tbl_ManutencaoItem> tbl_ManutencaoItem { get; set; }

	public virtual DbSet<tbl_ManutencaoItemHistorico> tbl_ManutencaoItemHistorico { get; set; }

	public virtual DbSet<tbl_ManutencaoItemLaudo> tbl_ManutencaoItemLaudo { get; set; }

	public virtual DbSet<tbl_ManutencaoItemLaudoPecas> tbl_ManutencaoItemLaudoPecas { get; set; }

	public virtual DbSet<tbl_ManutencaoServicos> tbl_ManutencaoServicos { get; set; }

	public virtual DbSet<tbl_ManutencaoStatus> tbl_ManutencaoStatus { get; set; }

	public virtual DbSet<tbl_Marcas> tbl_Marcas { get; set; }

	public virtual DbSet<tbl_Movimentacao> tbl_Movimentacao { get; set; }

	public virtual DbSet<tbl_NotaCancelada> tbl_NotaCancelada { get; set; }

	public virtual DbSet<tbl_NotaCanceladaItem> tbl_NotaCanceladaItem { get; set; }

	public virtual DbSet<tbl_NotaFiscal> tbl_NotaFiscal { get; set; }

	public virtual DbSet<tbl_NotaItem> tbl_NotaItem { get; set; }

	public virtual DbSet<tbl_NotaTipo> tbl_NotaTipo { get; set; }

	public virtual DbSet<tbl_Notificacao> tbl_Notificacao { get; set; }

	public virtual DbSet<tbl_Numeracao> tbl_Numeracao { get; set; }

	public virtual DbSet<tbl_Obra> tbl_Obra { get; set; }

	public virtual DbSet<tbl_OfxConciliation> tbl_OfxConciliation { get; set; }

	public virtual DbSet<tbl_OfxDados> tbl_OfxDados { get; set; }

	public virtual DbSet<tbl_OfxFile> tbl_OfxFile { get; set; }

	public virtual DbSet<tbl_OfxGroup> tbl_OfxGroup { get; set; }

	public virtual DbSet<tbl_Orcamento> tbl_Orcamento { get; set; }

	public virtual DbSet<tbl_OrcamentoItens> tbl_OrcamentoItens { get; set; }

	public virtual DbSet<tbl_Pais> tbl_Pais { get; set; }

	public virtual DbSet<tbl_Parametros> tbl_Parametros { get; set; }

	public virtual DbSet<tbl_Precificacao> tbl_Precificacao { get; set; }

	public virtual DbSet<tbl_ProdutoSerial> tbl_ProdutoSerial { get; set; }

	public virtual DbSet<tbl_ProdutoSerial_Alteracao> tbl_ProdutoSerial_Alteracao { get; set; }

	public virtual DbSet<tbl_Produto_TipoFranquia> tbl_Produto_TipoFranquia { get; set; }

	public virtual DbSet<tbl_Produtos> tbl_Produtos { get; set; }

	public virtual DbSet<tbl_ProdutosAplicacao> tbl_ProdutosAplicacao { get; set; }

	public virtual DbSet<tbl_ProdutosImoveis> tbl_ProdutosImoveis { get; set; }

	public virtual DbSet<tbl_ProdutosVeiculos> tbl_ProdutosVeiculos { get; set; }

	public virtual DbSet<tbl_Produtos_AlteracaoPreco> tbl_Produtos_AlteracaoPreco { get; set; }

	public virtual DbSet<tbl_ProposalOrigin> tbl_ProposalOrigin { get; set; }

	public virtual DbSet<tbl_Recibo> tbl_Recibo { get; set; }

	public virtual DbSet<tbl_ReciboCobranca> tbl_ReciboCobranca { get; set; }

	public virtual DbSet<tbl_ReciboEstorno> tbl_ReciboEstorno { get; set; }

	public virtual DbSet<tbl_ReciboItens> tbl_ReciboItens { get; set; }

	public virtual DbSet<tbl_ReciboMedicao> tbl_ReciboMedicao { get; set; }

	public virtual DbSet<tbl_ReciboMedicaoFaturas> tbl_ReciboMedicaoFaturas { get; set; }

	public virtual DbSet<tbl_ReciboMedicao_LOG> tbl_ReciboMedicao_LOG { get; set; }

	public virtual DbSet<tbl_ReciboStatusCobranca> tbl_ReciboStatusCobranca { get; set; }

	public virtual DbSet<tbl_Recibo_LOG> tbl_Recibo_LOG { get; set; }

	public virtual DbSet<tbl_RemessaBoleto> tbl_RemessaBoleto { get; set; }

	public virtual DbSet<tbl_RemessaVirtual> tbl_RemessaVirtual { get; set; }

	public virtual DbSet<tbl_RetornoWebHook> tbl_RetornoWebHook { get; set; }

	public virtual DbSet<tbl_RetornoWebHook_Signers> tbl_RetornoWebHook_Signers { get; set; }

	public virtual DbSet<tbl_SEGAccessCount> tbl_SEGAccessCount { get; set; }

	public virtual DbSet<tbl_SEGFormulario> tbl_SEGFormulario { get; set; }

	public virtual DbSet<tbl_SEGGrupo> tbl_SEGGrupo { get; set; }

	public virtual DbSet<tbl_SEGGrupoObjeto> tbl_SEGGrupoObjeto { get; set; }

	public virtual DbSet<tbl_SEGGrupoUsuario> tbl_SEGGrupoUsuario { get; set; }

	public virtual DbSet<tbl_SEGModulo> tbl_SEGModulo { get; set; }

	public virtual DbSet<tbl_SEGObjetos> tbl_SEGObjetos { get; set; }

	public virtual DbSet<tbl_SEGUsuarioObjeto> tbl_SEGUsuarioObjeto { get; set; }

	public virtual DbSet<tbl_Saidas> tbl_Saidas { get; set; }

	public virtual DbSet<tbl_Setor> tbl_Setor { get; set; }

	public virtual DbSet<tbl_SolicitaEntrega> tbl_SolicitaEntrega { get; set; }

	public virtual DbSet<tbl_SolicitaEntregaItens> tbl_SolicitaEntregaItens { get; set; }

	public virtual DbSet<tbl_SolicitaRetirada> tbl_SolicitaRetirada { get; set; }

	public virtual DbSet<tbl_SolicitaRetiradaItens> tbl_SolicitaRetiradaItens { get; set; }

	public virtual DbSet<tbl_Target> tbl_Target { get; set; }

	public virtual DbSet<tbl_TipoContato> tbl_TipoContato { get; set; }

	public virtual DbSet<tbl_TipoContrato> tbl_TipoContrato { get; set; }

	public virtual DbSet<tbl_TipoCorRGB> tbl_TipoCorRGB { get; set; }

	public virtual DbSet<tbl_TipoCorTemas> tbl_TipoCorTemas { get; set; }

	public virtual DbSet<tbl_TipoLocacao> tbl_TipoLocacao { get; set; }

	public virtual DbSet<tbl_TipoSolicitaRetirada> tbl_TipoSolicitaRetirada { get; set; }

	public virtual DbSet<tbl_TipoTarifa> tbl_TipoTarifa { get; set; }

	public virtual DbSet<tbl_Transacao> tbl_Transacao { get; set; }

	public virtual DbSet<tbl_Unidade> tbl_Unidade { get; set; }

	public virtual DbSet<tbl_RetiradaMotivos> tbl_RetiradaMotivos { get; set; }

	#endregion Tables

	#region Views

	public virtual DbSet<viw_AtestadoClienteObra> viw_AtestadoClienteObra { get; set; }

	public virtual DbSet<viw_Bairro> viw_Bairro { get; set; }

	public virtual DbSet<viw_ClassificacaoFaturamento> viw_ClassificacaoFaturamento { get; set; }

	public virtual DbSet<viw_ClassificacaoFaturamento2> viw_ClassificacaoFaturamento2 { get; set; }

	public virtual DbSet<viw_ComissaoClientes> viw_ComissaoClientes { get; set; }

	public virtual DbSet<viw_ConsFatura> viw_ConsFatura { get; set; }

	public virtual DbSet<viw_Contrato> viw_Contrato { get; set; }

	public virtual DbSet<viw_ContratoCompanyRepresentatives> viw_ContratoCompanyRepresentatives { get; set; }

	public virtual DbSet<viw_ContratoRepresentanteLegal> viw_ContratoRepresentanteLegal { get; set; }

	public virtual DbSet<viw_ContratoResepresentanteLegal> viw_ContratoResepresentanteLegal { get; set; }

	public virtual DbSet<viw_EmbarqueItemEntregue> viw_EmbarqueItemEntregue { get; set; }

	public virtual DbSet<viw_EmbarqueRomaneio> viw_EmbarqueRomaneio { get; set; }

	public virtual DbSet<viw_EntradaLocacao> viw_EntradaLocacao { get; set; }

	public virtual DbSet<viw_EquipamentoManutencao> viw_EquipamentoManutencao { get; set; }

	public virtual DbSet<viw_EstoqueLocado> viw_EstoqueLocado { get; set; }

	public virtual DbSet<viw_EstoqueProdutos> viw_EstoqueProdutos { get; set; }

	public virtual DbSet<viw_EstoqueSerial> viw_EstoqueSerial { get; set; }

	public virtual DbSet<viw_EstoqueTotal> viw_EstoqueTotal { get; set; }

	public virtual DbSet<viw_FaturaManutencao> viw_FaturaManutencao { get; set; }

	public virtual DbSet<viw_Faturamento> viw_Faturamento { get; set; }

	public virtual DbSet<viw_FaturasEmAberto> viw_FaturasEmAberto { get; set; }

	public virtual DbSet<viw_FluxoCaixa> viw_FluxoCaixa { get; set; }

	public virtual DbSet<viw_FluxoCaixaTotal> viw_FluxoCaixaTotal { get; set; }

	public virtual DbSet<viw_GuiaRemessa> viw_GuiaRemessa { get; set; }

	public virtual DbSet<viw_GuiaRetirada> viw_GuiaRetirada { get; set; }

	public virtual DbSet<viw_HistoricoLocacao> viw_HistoricoLocacao { get; set; }

	public virtual DbSet<viw_LocacaoItens> viw_LocacaoItens { get; set; }

	public virtual DbSet<viw_LocacaoItensFaturamento> viw_LocacaoItensFaturamento { get; set; }

	public virtual DbSet<viw_LogFaturas_Alt_Venc> viw_LogFaturas_Alt_Venc { get; set; }

	public virtual DbSet<viw_ManutencaoPecasEmpenhadas> viw_ManutencaoPecasEmpenhadas { get; set; }

	public virtual DbSet<viw_NotaItemResumo> viw_NotaItemResumo { get; set; }

	public virtual DbSet<viw_NotaRetorno> viw_NotaRetorno { get; set; }

	public virtual DbSet<viw_NumSerieUltimaManutencao> viw_NumSerieUltimaManutencao { get; set; }

	public virtual DbSet<viw_ObraContrato> viw_ObraContrato { get; set; }

	public virtual DbSet<viw_OutrasSaidas> viw_OutrasSaidas { get; set; }

	public virtual DbSet<viw_QtdeItensRetornados> viw_QtdeItensRetornados { get; set; }

	public virtual DbSet<viw_ReciboMedicao> viw_ReciboMedicao { get; set; }

	public virtual DbSet<viw_RelatorioFaturasPeriodo> viw_RelatorioFaturasPeriodo { get; set; }

	public virtual DbSet<viw_ResultadoOperacional> viw_ResultadoOperacional { get; set; }

	public virtual DbSet<viw_ResumoClientesCobranca> viw_ResumoClientesCobranca { get; set; }

	public virtual DbSet<viw_ResumoClientesComissao> viw_ResumoClientesComissao { get; set; }

	public virtual DbSet<viw_ResumoClientesComissaoDashboard> viw_ResumoClientesComissaoDashboard { get; set; }

	public virtual DbSet<viw_ResumoFaturasCobrancas> viw_ResumoFaturasCobrancas { get; set; }

	public virtual DbSet<viw_StatusCobranca> viw_StatusCobranca { get; set; }

	public virtual DbSet<viw_TermoEntrega> viw_TermoEntrega { get; set; }

	#endregion Views

	#region Stored Procedures
	public virtual DbSet<ComboBoxPadrao> spc_CarregarDadosCombo { get; set; }
	public virtual DbSet<SerialLocalizacao> SerialLocalizacao { get; set; }
	public virtual DbSet<DadosNotasRota> DadosNotasRota { get; set; }
	public virtual DbSet<spc_AddLocacaoItensDTO> spc_AddLocacaoItensDTO { get; set; }
	public virtual DbSet<spc_AtualizaNumerosParametrosDTO> spc_AtualizaNumerosParametrosDTO { get; set; }
	public virtual DbSet<spc_AuditarLogin> spc_AuditarLogin { get; set; }
	public virtual DbSet<spc_AuditorNumSerie> spc_AuditorNumSerie { get; set; }
	public virtual DbSet<spc_CarregarClientes> spc_CarregarClientes { get; set; }
	public virtual DbSet<spc_CarregaRetorno> spc_CarregaRetorno { get; set; }
	public virtual DbSet<spc_CarregarSaldoDevedorCliente> spc_CarregarSaldoDevedorCliente { get; set; }
	public virtual DbSet<spc_CodigoProduto> spc_CodigoProduto { get; set; }
	public virtual DbSet<spc_ConsDadosProtesto> spc_ConsDadosProtesto { get; set; }
	public virtual DbSet<spc_ConsEntradaDTO> spc_ConsEntradaDTO { get; set; }
	public virtual DbSet<spc_ConsFatura> spc_ConsFatura { get; set; }
	public virtual DbSet<spc_ConsInformesReembolso> spc_ConsInformesReembolso { get; set; }
	public virtual DbSet<spc_ConsLocacao> spc_ConsLocacao { get; set; }
	public virtual DbSet<spc_ConsLocacaoItens> spc_ConsLocacaoItens { get; set; }
	public virtual DbSet<spc_ConsLocacaoItensObraDTO> spc_ConsLocacaoItensObraDTO { get; set; }
	public virtual DbSet<spc_ConsManutencao> spc_ConsManutencao { get; set; }
	public virtual DbSet<spc_ConsMovimentacao> spc_ConsMovimentacao { get; set; }
	public virtual DbSet<spc_ConsNumSerieDTO> spc_ConsNumSerieDTO { get; set; }
	public virtual DbSet<spc_ConsOrcamentoResumoTipoDTO> spc_ConsOrcamentoResumoTipoDTO { get; set; }
	public virtual DbSet<spc_ConsResumoCategoriasProdutosDTO> spc_ConsResumoCategoriasProdutosDTO { get; set; }
	public virtual DbSet<spc_ConsResumoClientesFaturasDTO> spc_ConsResumoClientesFaturasDTO { get; set; }
	public virtual DbSet<spc_ConsResumoContratoAssinaturaDTO> spc_ConsResumoContratoAssinaturaDTO { get; set; }
	public virtual DbSet<spc_ConsResumoFinanceiroDTO> spc_ConsResumoFinanceiroDTO { get; set; }
	public virtual DbSet<spc_ConsResumoFornecedoresDTO> spc_ConsResumoFornecedoresDTO { get; set; }
	public virtual DbSet<spc_ConsResumoInadimplenciaDTO> spc_ConsResumoInadimplenciaDTO { get; set; }
	public virtual DbSet<spc_ConsResumoMelhoresClientesDTO> spc_ConsResumoMelhoresClientesDTO { get; set; }
	public virtual DbSet<spc_ConsResumoVencimentosDTO> spc_ConsResumoVencimentosDTO { get; set; }
	public virtual DbSet<spc_ConsResumoVendedoresDTO> spc_ConsResumoVendedoresDTO { get; set; }
	public virtual DbSet<spc_ConsVencimentosDTO> spc_ConsVencimentosDTO { get; set; }
	public virtual DbSet<spc_DadosClienteItensOS> spc_DadosClienteItensOS { get; set; }
	public virtual DbSet<spc_DetalhesCliente> spc_DetalhesCliente { get; set; }
	public virtual DbSet<spc_DetalhesProdutoDTO> spc_DetalhesProdutoDTO { get; set; }
	public virtual DbSet<spc_GeraRecibo> spc_GeraRecibo { get; set; }
	public virtual DbSet<spc_GuiasRetirada> spc_GuiasRetirada { get; set; }
	public virtual DbSet<spc_HistoricoLocacoesDTO> spc_HistoricoLocacoesDTO { get; set; }
	public virtual DbSet<spc_HistoricoNumSerie> spc_HistoricoNumSerie { get; set; }
	public virtual DbSet<spc_InformacoesManutencaoDTO> spc_InformacoesManutencaoDTO { get; set; }
	public virtual DbSet<spc_InformeEquipamentos> spc_InformeEquipamentos { get; set; }
	public virtual DbSet<spc_ListInventario> spc_ListInventario { get; set; }
	public virtual DbSet<spc_LocacaoItemRetornoDTO> spc_LocacaoItemRetornoDTO { get; set; }
	public virtual DbSet<spc_LocacaoNota> spc_LocacaoNota { get; set; }
	public virtual DbSet<spc_LocacaoTrocaItemDTO> spc_LocacaoTrocaItemDTO { get; set; }
	public virtual DbSet<spc_Orcamento> spc_Orcamento { get; set; }
	public virtual DbSet<spc_PesqCliente> spc_PesqCliente { get; set; }
	public virtual DbSet<spc_PesqFatura> spc_PesqFatura { get; set; }
	public virtual DbSet<spc_PesqFaturasEmAberto> spc_PesqFaturasEmAberto { get; set; }
	public virtual DbSet<spc_PesqLocacaoItens> spc_PesqLocacaoItens { get; set; }
	public virtual DbSet<spc_PesqMedicao> spc_PesqMedicao { get; set; }
	public virtual DbSet<spc_PesqNotaFiscal> spc_PesqNotaFiscal { get; set; }
	public virtual DbSet<spc_PesqObra> spc_PesqObra { get; set; }
	public virtual DbSet<spc_PesqOrcamentoDTO> spc_PesqOrcamentoDTO { get; set; }
	public virtual DbSet<spc_PesqProdutoDTO> spc_PesqProdutoDTO { get; set; }
	public virtual DbSet<spc_PesqProdutosDTO> spc_PesqProdutosDTO { get; set; }
	public virtual DbSet<spc_PesqProdutoSerial> spc_PesqProdutoSerial { get; set; }
	public virtual DbSet<spc_PesqProdutosLocados> spc_PesqProdutosLocados { get; set; }
	public virtual DbSet<spc_PesqSaidasDTO> spc_PesqSaidasDTO { get; set; }
	public virtual DbSet<spc_Produtos_AlteracaoPreco> spc_Produtos_AlteracaoPreco { get; set; }
	public virtual DbSet<spc_QuantidadeOSFinalizadaMecanicoDTO> spc_QuantidadeOSFinalizadaMecanicoDTO { get; set; }
	public virtual DbSet<spc_RelFaturasDetalhesDTO> spc_RelFaturasDetalhesDTO { get; set; }
	public virtual DbSet<spc_RenovarItem> spc_RenovarItem { get; set; }
	public virtual DbSet<spc_SEGAcessosUsuario> spc_SEGAcessosUsuario { get; set; }
	public virtual DbSet<spc_TopCategoriaManutencaoDTO> spc_TopCategoriaManutencaoDTO { get; set; }
	public virtual DbSet<spc_TopClientesManutencaoDTO> spc_TopClientesManutencaoDTO { get; set; }
	public virtual DbSet<spc_TopClientesSubstituicaoDTO> spc_TopClientesSubstituicaoDTO { get; set; }
	public virtual DbSet<spc_TopEquipamentosManutencaoDTO> spc_TopEquipamentosManutencaoDTO { get; set; }
	public virtual DbSet<spc_TopFonecedoresDTO> spc_TopFonecedoresDTO { get; set; }
	public virtual DbSet<spc_TopMarcasManutencaoDTO> spc_TopMarcasManutencaoDTO { get; set; }
	public virtual DbSet<spc_TopOficinasManutencao> spc_TopOficinasManutencao { get; set; }
	public virtual DbSet<spc_TopPecasCompradasDTO> spc_TopPecasCompradasDTO { get; set; }
	public virtual DbSet<spc_FINObterLancamentosDTO> spc_FINObterLancamentosDTO { get; set; }
	public virtual DbSet<spc_FINObterLancamentosOFX> spc_FINObterLancamentosOFX { get; set; }
	public virtual DbSet<spc_FINObterLancamentosCalendarioDTO> spc_FINObterLancamentosCalendarioDTO { get; set; }
	public virtual DbSet<spc_ConsComissaoDTO> spc_ConsComissaoDTO { get; set; }
	public virtual DbSet<spc_ConsComissaoResumoDTO> spc_ConsComissaoResumoDTO { get; set; }
	public virtual DbSet<spc_ConsComissaoAnualDTO> spc_ConsComissaoAnualDTO { get; set; }
	public virtual DbSet<spc_ConsResumoFaturaStatus> spc_ConsResumoFaturaStatus { get; set; }

	#endregion Stored Procedures

	protected override void OnModelCreating(ModelBuilder modelBuilder)
	{
		modelBuilder.ApplyConfigurationsFromAssembly(typeof(LocadorContext).Assembly);

		#region Stored Procedures

		modelBuilder.Entity<ComboBoxPadrao>(e => e.HasNoKey());
		modelBuilder.Entity<SerialLocalizacao>(e => e.HasNoKey());
		modelBuilder.Entity<DadosNotasRota>(e => e.HasNoKey());
		modelBuilder.Entity<spc_AddLocacaoItensDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_AtualizaNumerosParametrosDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_AuditorNumSerie>(e => e.HasNoKey());
		modelBuilder.Entity<spc_CarregarClientes>(e => e.HasNoKey());
		modelBuilder.Entity<spc_CarregaRetorno>(e => e.HasNoKey());
		modelBuilder.Entity<spc_CarregarSaldoDevedorCliente>(e => e.HasNoKey());
		modelBuilder.Entity<spc_CodigoProduto>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsDadosProtesto>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsEntradaDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsFatura>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsInformesReembolso>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsLocacao>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsLocacaoItens>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsLocacaoItensObraDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsManutencao>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsMovimentacao>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsNumSerieDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsOrcamentoResumoTipoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoCategoriasProdutosDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoClientesFaturasDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoContratoAssinaturaDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoFinanceiroDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoFornecedoresDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoInadimplenciaDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoMelhoresClientesDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoVencimentosDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoVendedoresDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsVencimentosDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_DadosClienteItensOS>(e => e.HasNoKey());
		modelBuilder.Entity<spc_DetalhesCliente>(e => e.HasNoKey());
		modelBuilder.Entity<spc_DetalhesProdutoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_GeraRecibo>(e => e.HasNoKey());
		modelBuilder.Entity<spc_GuiasRetirada>(e => e.HasNoKey());
		modelBuilder.Entity<spc_HistoricoLocacoesDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_HistoricoNumSerie>(e => e.HasNoKey());
		modelBuilder.Entity<spc_InformacoesManutencaoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_InformeEquipamentos>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ListInventario>(e => e.HasNoKey());
		modelBuilder.Entity<spc_LocacaoItemRetornoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_LocacaoNota>(e => e.HasNoKey());
		modelBuilder.Entity<spc_LocacaoTrocaItemDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_Orcamento>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqCliente>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqFatura>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqFaturasEmAberto>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqLocacaoItens>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqMedicao>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqNotaFiscal>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqObra>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqOrcamentoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqProdutoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqProdutosDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqProdutoSerial>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqProdutosLocados>(e => e.HasNoKey());
		modelBuilder.Entity<spc_PesqSaidasDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_Produtos_AlteracaoPreco>(e => e.HasNoKey());
		modelBuilder.Entity<spc_QuantidadeOSFinalizadaMecanicoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_RelFaturasDetalhesDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_RenovarItem>(e => e.HasNoKey());
		modelBuilder.Entity<spc_SEGAcessosUsuario>(e => e.HasNoKey());
		modelBuilder.Entity<spc_TopCategoriaManutencaoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_TopClientesManutencaoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_TopClientesSubstituicaoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_TopEquipamentosManutencaoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_TopFonecedoresDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_TopMarcasManutencaoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_TopOficinasManutencao>(e => e.HasNoKey());
		modelBuilder.Entity<spc_TopPecasCompradasDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_FINObterLancamentosDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_FINObterLancamentosOFX>(e => e.HasNoKey());
		modelBuilder.Entity<spc_FINObterLancamentosCalendarioDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsComissaoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsComissaoResumoDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsComissaoAnualDTO>(e => e.HasNoKey());
		modelBuilder.Entity<spc_ConsResumoFaturaStatus>(e => e.HasNoKey());

		#endregion Stored Procedures

		OnModelCreatingPartial(modelBuilder);
	}

	partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}