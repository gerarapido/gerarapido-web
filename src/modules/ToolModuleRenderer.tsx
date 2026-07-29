"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { ToolModuleProps } from "@/modules/types";

const toolModules: Record<string, ComponentType<ToolModuleProps>> = {
  "calculadora-13-salario": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-13-salario/Calculadora13Salario")
  ),
  "calculadora-adicional-noturno": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-adicional-noturno/CalculadoraAdicionalNoturno")
  ),
  "calculadora-agua": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-agua/CalculadoraAgua")
  ),
  "calculadora-aposentadoria": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-aposentadoria/CalculadoraAposentadoria")
  ),
  "calculadora-area": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-area/CalculadoraArea")
  ),
  "calculadora-ascendente": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-ascendente/CalculadoraAscendente")
  ),
  "calculadora-calorias": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-calorias/CalculadoraCalorias")
  ),
  "calculadora-cheque-especial": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-cheque-especial/CalculadoraChequeEspecial")
  ),
  "calculadora-churrasco": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-churrasco/CalculadoraChurrasco")
  ),
  "calculadora-cientifica": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-cientifica/CalculadoraCientifica")
  ),
  "calculadora-comissao-vendas": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-comissao-vendas/CalculadoraComissaoVendas")
  ),
  "calculadora-concreto": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-concreto/CalculadoraConcreto")
  ),
  "calculadora-consumo-combustivel": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-consumo-combustivel/CalculadoraConsumoCombustivel")
  ),
  "calculadora-datas": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-datas/CalculadoraDatas")
  ),
  "calculadora-desconto": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-desconto/CalculadoraDesconto")
  ),
  "calculadora-do-amor": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-do-amor/CalculadoraDoAmor")
  ),
  "calculadora-emprestimo": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-emprestimo/CalculadoraEmprestimo")
  ),
  "calculadora-emprestimo-consignado": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-emprestimo-consignado/CalculadoraEmprestimoConsignado")
  ),
  "calculadora-energia": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-energia/CalculadoraEnergia")
  ),
  "calculadora-ferias": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-ferias/CalculadoraFerias")
  ),
  "calculadora-fgts": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-fgts/CalculadoraFgts")
  ),
  "calculadora-financiamento": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-financiamento/CalculadoraFinanciamento")
  ),
  "calculadora-gasolina-etanol": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-gasolina-etanol/CalculadoraGasolinaEtanol")
  ),
  "calculadora-gorjeta": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-gorjeta/CalculadoraGorjeta")
  ),
  "calculadora-gravidez": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-gravidez/CalculadoraGravidez")
  ),
  "calculadora-horas-extras": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-horas-extras/CalculadoraHorasExtras")
  ),
  "calculadora-horas-trabalhadas": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-horas-trabalhadas/CalculadoraHorasTrabalhadas")
  ),
  "calculadora-idade": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-idade/CalculadoraIdade")
  ),
  "calculadora-idade-cachorro": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-idade-cachorro/CalculadoraIdadeCachorro")
  ),
  "calculadora-imc": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-imc/CalculadoraImc")
  ),
  "calculadora-imposto-renda": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-imposto-renda/CalculadoraImpostoRenda")
  ),
  "calculadora-inflacao": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-inflacao/CalculadoraInflacao")
  ),
  "calculadora-inss": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-inss/CalculadoraInss")
  ),
  "calculadora-internet": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-internet/CalculadoraInternet")
  ),
  "calculadora-investimentos": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-investimentos/CalculadoraInvestimentos")
  ),
  "calculadora-juros-cartao": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-juros-cartao/CalculadoraJurosCartao")
  ),
  "calculadora-juros-compostos": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-juros-compostos/CalculadoraJurosCompostos")
  ),
  "calculadora-juros-simples": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-juros-simples/CalculadoraJurosSimples")
  ),
  "calculadora-macros": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-macros/CalculadoraMacros")
  ),
  "calculadora-margem-lucro": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-margem-lucro/CalculadoraMargemLucro")
  ),
  "calculadora-media": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-media/CalculadoraMedia")
  ),
  "calculadora-numerologia": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-numerologia/CalculadoraNumerologia")
  ),
  "calculadora-ovulacao": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-ovulacao/CalculadoraOvulacao")
  ),
  "calculadora-parcelamento": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-parcelamento/CalculadoraParcelamento")
  ),
  "calculadora-periodo-datas": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-periodo-datas/CalculadoraPeriodoDatas")
  ),
  "calculadora-peso-ideal": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-peso-ideal/CalculadoraPesoIdeal")
  ),
  "calculadora-piso": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-piso/CalculadoraPiso")
  ),
  "calculadora-pizza": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-pizza/CalculadoraPizza")
  ),
  "calculadora-porcentagem": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-porcentagem/CalculadoraPorcentagem")
  ),
  "calculadora-regra-de-tres": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-regra-de-tres/CalculadoraRegraDeTres")
  ),
  "calculadora-rescisao": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-rescisao/CalculadoraRescisao")
  ),
  "calculadora-roi": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-roi/CalculadoraRoi")
  ),
  "calculadora-salario-liquido": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-salario-liquido/CalculadoraSalarioLiquido")
  ),
  "calculadora-salario-liquido-pj": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-salario-liquido-pj/CalculadoraSalarioLiquidoPj")
  ),
  "calculadora-simples": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-simples/CalculadoraSimples")
  ),
  "calculadora-tinta": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-tinta/CalculadoraTinta")
  ),
  "calculadora-tmb": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-tmb/CalculadoraTmb")
  ),
  "calculadora-viagem": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-viagem/CalculadoraViagem")
  ),
  "calculadora-volume": dynamic<ToolModuleProps>(
    () => import("@/modules/calculadoras/calculadora-volume/CalculadoraVolume")
  ),
  "contador-caracteres": dynamic<ToolModuleProps>(
    () => import("@/modules/contadores/contador-caracteres/ContadorCaracteres")
  ),
  "contador-dias": dynamic<ToolModuleProps>(() => import("@/modules/contadores/contador-dias/ContadorDias")),
  "contador-linhas": dynamic<ToolModuleProps>(
    () => import("@/modules/contadores/contador-linhas/ContadorLinhas")
  ),
  "contador-palavras": dynamic<ToolModuleProps>(
    () => import("@/modules/contadores/contador-palavras/ContadorPalavras")
  ),
  "conversor-base64": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-base64/ConversorBase64")
  ),
  "conversor-binario-decimal-hexadecimal": dynamic<ToolModuleProps>(
    () =>
      import("@/modules/conversores/conversor-binario-decimal-hexadecimal/ConversorBinarioDecimalHexadecimal")
  ),
  "conversor-cores": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-cores/ConversorCores")
  ),
  "conversor-csv-json": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-csv-json/ConversorCsvJson")
  ),
  "conversor-data": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-data/ConversorData")
  ),
  "conversor-fuso-horario": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-fuso-horario/ConversorFusoHorario")
  ),
  "conversor-json-yaml": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-json-yaml/ConversorJsonYaml")
  ),
  "conversor-moedas": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-moedas/ConversorMoedas")
  ),
  "conversor-tamanho-arquivo": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-tamanho-arquivo/ConversorTamanhoArquivo")
  ),
  "conversor-temperatura": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-temperatura/ConversorTemperatura")
  ),
  "conversor-texto": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-texto/ConversorTexto")
  ),
  "conversor-unidades": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-unidades/ConversorUnidades")
  ),
  "conversor-url": dynamic<ToolModuleProps>(() => import("@/modules/conversores/conversor-url/ConversorUrl")),
  "conversor-velocidade": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/conversor-velocidade/ConversorVelocidade")
  ),
  "gerador-slug": dynamic<ToolModuleProps>(() => import("@/modules/conversores/gerador-slug/GeradorSlug")),
  "numero-por-extenso": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/numero-por-extenso/NumeroPorExtenso")
  ),
  "removedor-acentos": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/removedor-acentos/RemovedorAcentos")
  ),
  "valor-por-extenso": dynamic<ToolModuleProps>(
    () => import("@/modules/conversores/valor-por-extenso/ValorPorExtenso")
  ),
  "pdf/comprimir-pdf": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/comprimir-pdf/PdfComprimirPdf")
  ),
  "pdf/dividir-pdf": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/dividir-pdf/PdfDividirPdf")
  ),
  "pdf/jpg-para-pdf": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/jpg-para-pdf/PdfJpgParaPdf")
  ),
  "pdf/juntar-pdf": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/juntar-pdf/PdfJuntarPdf")
  ),
  "pdf/numerar-paginas-pdf": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/numerar-paginas-pdf/PdfNumerarPaginasPdf")
  ),
  "pdf/pdf-para-jpg": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/pdf-para-jpg/PdfPdfParaJpg")
  ),
  "pdf/pdf-para-word": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/pdf-para-word/PdfPdfParaWord")
  ),
  "pdf/proteger-pdf": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/proteger-pdf/PdfProtegerPdf")
  ),
  "pdf/remover-senha-pdf": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/remover-senha-pdf/PdfRemoverSenhaPdf")
  ),
  "pdf/word-para-pdf": dynamic<ToolModuleProps>(
    () => import("@/modules/ferramentas-pdf/word-para-pdf/PdfWordParaPdf")
  ),
  "formatador-html": dynamic<ToolModuleProps>(
    () => import("@/modules/formatadores/formatador-html/FormatadorHtml")
  ),
  "formatador-json": dynamic<ToolModuleProps>(
    () => import("@/modules/formatadores/formatador-json/FormatadorJson")
  ),
  "formatador-markdown": dynamic<ToolModuleProps>(
    () => import("@/modules/formatadores/formatador-markdown/FormatadorMarkdown")
  ),
  "formatador-sql": dynamic<ToolModuleProps>(
    () => import("@/modules/formatadores/formatador-sql/FormatadorSql")
  ),
  "minificador-css": dynamic<ToolModuleProps>(
    () => import("@/modules/formatadores/minificador-css/MinificadorCss")
  ),
  "cartoes-de-teste-pagamento": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/cartoes-de-teste-pagamento/CartoesDeTestePagamento")
  ),
  "gerador-assinatura-email": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-assinatura-email/GeradorAssinaturaEmail")
  ),
  "gerador-boleto": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-boleto/GeradorBoleto")
  ),
  "gerador-cartao": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-cartao/GeradorCartao")
  ),
  "gerador-cep": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-cep/GeradorCep")),
  "gerador-cnh": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-cnh/GeradorCnh")),
  "gerador-cnpj": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-cnpj/GeradorCnpj")),
  "gerador-codigo-barras": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-codigo-barras/GeradorCodigoBarras")
  ),
  "gerador-comprovante": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-comprovante/GeradorComprovante")
  ),
  "gerador-conta-bancaria": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-conta-bancaria/GeradorContaBancaria")
  ),
  "gerador-contrato": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-contrato/GeradorContrato")
  ),
  "gerador-cpf": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-cpf/GeradorCpf")),
  "gerador-curriculo": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-curriculo/GeradorCurriculo")
  ),
  "gerador-declaracao": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-declaracao/GeradorDeclaracao")
  ),
  "gerador-email": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-email/GeradorEmail")),
  "gerador-endereco": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-endereco/GeradorEndereco")
  ),
  "gerador-frases": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-frases/GeradorFrases")
  ),
  "gerador-gradiente-css": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-gradiente-css/GeradorGradienteCss")
  ),
  "gerador-hash": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-hash/GeradorHash")),
  "gerador-holerite": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-holerite/GeradorHolerite")
  ),
  "gerador-inscricao-estadual": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-inscricao-estadual/GeradorInscricaoEstadual")
  ),
  "gerador-link-whatsapp": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-link-whatsapp/GeradorLinkWhatsapp")
  ),
  "gerador-lorem": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-lorem/GeradorLorem")),
  "gerador-meta-tags": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-meta-tags/GeradorMetaTags")
  ),
  "gerador-nick": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-nick/GeradorNick")),
  "gerador-nome-fantasia": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-nome-fantasia/GeradorNomeFantasia")
  ),
  "gerador-nomes": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-nomes/GeradorNomes")),
  "gerador-numeros": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-numeros/GeradorNumeros")
  ),
  "gerador-personagens-colorir": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-personagens-colorir/GeradorPersonagensColorir")
  ),
  "gerador-pessoa": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-pessoa/GeradorPessoa")
  ),
  "gerador-pix": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-pix/GeradorPix")),
  "gerador-placa": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-placa/GeradorPlaca")),
  "gerador-politica-privacidade": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-politica-privacidade/GeradorPoliticaPrivacidade")
  ),
  "gerador-qrcode": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-qrcode/GeradorQrcode")
  ),
  "gerador-recibo": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-recibo/GeradorRecibo")
  ),
  "gerador-rg": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-rg/GeradorRg")),
  "gerador-senha": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-senha/GeradorSenha")),
  "gerador-token": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-token/GeradorToken")),
  "gerador-usuario": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/gerador-usuario/GeradorUsuario")
  ),
  "gerador-uuid": dynamic<ToolModuleProps>(() => import("@/modules/geradores/gerador-uuid/GeradorUuid")),
  "sorteador-online": dynamic<ToolModuleProps>(
    () => import("@/modules/geradores/sorteador-online/SorteadorOnline")
  ),
  "planilha-controle-aluguel-excel-gratis": dynamic<ToolModuleProps>(
    () =>
      import("@/modules/planilhas/planilha-controle-aluguel-excel-gratis/PlanilhaControleAluguelExcelGratis")
  ),
  "planilha-controle-dividas-excel-gratis": dynamic<ToolModuleProps>(
    () =>
      import("@/modules/planilhas/planilha-controle-dividas-excel-gratis/PlanilhaControleDividasExcelGratis")
  ),
  "planilha-controle-financeiro-excel-gratis": dynamic<ToolModuleProps>(
    () =>
      import("@/modules/planilhas/planilha-controle-financeiro-excel-gratis/PlanilhaControleFinanceiroExcelGratis")
  ),
  "planilha-controle-investimentos-excel-gratis": dynamic<ToolModuleProps>(
    () =>
      import("@/modules/planilhas/planilha-controle-investimentos-excel-gratis/PlanilhaControleInvestimentosExcelGratis")
  ),
  "planilha-gastos-pessoais-excel-gratis": dynamic<ToolModuleProps>(
    () =>
      import("@/modules/planilhas/planilha-gastos-pessoais-excel-gratis/PlanilhaGastosPessoaisExcelGratis")
  ),
  "planilha-metas-financeiras-excel-gratis": dynamic<ToolModuleProps>(
    () =>
      import("@/modules/planilhas/planilha-metas-financeiras-excel-gratis/PlanilhaMetasFinanceirasExcelGratis")
  ),
  "planilha-orcamento-mensal-excel-gratis": dynamic<ToolModuleProps>(
    () =>
      import("@/modules/planilhas/planilha-orcamento-mensal-excel-gratis/PlanilhaOrcamentoMensalExcelGratis")
  ),
  "cara-ou-coroa": dynamic<ToolModuleProps>(() => import("@/modules/utilidades/cara-ou-coroa/CaraOuCoroa")),
  "comprimir-imagem": dynamic<ToolModuleProps>(
    () => import("@/modules/utilidades/comprimir-imagem/ComprimirImagem")
  ),
  "contador-cliques": dynamic<ToolModuleProps>(
    () => import("@/modules/utilidades/contador-cliques/ContadorCliques")
  ),
  "conversor-imagem": dynamic<ToolModuleProps>(
    () => import("@/modules/utilidades/conversor-imagem/ConversorImagem")
  ),
  "cronometro-online": dynamic<ToolModuleProps>(
    () => import("@/modules/utilidades/cronometro-online/CronometroOnline")
  ),
  "dado-online": dynamic<ToolModuleProps>(() => import("@/modules/utilidades/dado-online/DadoOnline")),
  "descobrir-meu-ip": dynamic<ToolModuleProps>(
    () => import("@/modules/utilidades/descobrir-meu-ip/DescobrirMeuIp")
  ),
  "foto-3x4": dynamic<ToolModuleProps>(() => import("@/modules/utilidades/foto-3x4/Foto3x4")),
  "redimensionar-imagem": dynamic<ToolModuleProps>(
    () => import("@/modules/utilidades/redimensionar-imagem/RedimensionarImagem")
  ),
  "roleta-decisao": dynamic<ToolModuleProps>(
    () => import("@/modules/utilidades/roleta-decisao/RoletaDecisao")
  ),
  "temporizador-online": dynamic<ToolModuleProps>(
    () => import("@/modules/utilidades/temporizador-online/TemporizadorOnline")
  ),
  "validador-cartao": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-cartao/ValidadorCartao")
  ),
  "validador-cep": dynamic<ToolModuleProps>(() => import("@/modules/validadores/validador-cep/ValidadorCep")),
  "validador-cnpj": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-cnpj/ValidadorCnpj")
  ),
  "validador-cns": dynamic<ToolModuleProps>(() => import("@/modules/validadores/validador-cns/ValidadorCns")),
  "validador-conta-bancaria": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-conta-bancaria/ValidadorContaBancaria")
  ),
  "validador-cpf": dynamic<ToolModuleProps>(() => import("@/modules/validadores/validador-cpf/ValidadorCpf")),
  "validador-datas": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-datas/ValidadorDatas")
  ),
  "validador-email": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-email/ValidadorEmail")
  ),
  "validador-iban": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-iban/ValidadorIban")
  ),
  "validador-ip": dynamic<ToolModuleProps>(() => import("@/modules/validadores/validador-ip/ValidadorIp")),
  "validador-json": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-json/ValidadorJson")
  ),
  "validador-pis-pasep": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-pis-pasep/ValidadorPisPasep")
  ),
  "validador-placa": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-placa/ValidadorPlaca")
  ),
  "validador-primo": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-primo/ValidadorPrimo")
  ),
  "validador-regex": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-regex/ValidadorRegex")
  ),
  "validador-renavam": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-renavam/ValidadorRenavam")
  ),
  "validador-senha": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-senha/ValidadorSenha")
  ),
  "validador-telefone": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-telefone/ValidadorTelefone")
  ),
  "validador-titulo-eleitor": dynamic<ToolModuleProps>(
    () => import("@/modules/validadores/validador-titulo-eleitor/ValidadorTituloEleitor")
  ),
  "validador-url": dynamic<ToolModuleProps>(() => import("@/modules/validadores/validador-url/ValidadorUrl")),
  "validador-xml": dynamic<ToolModuleProps>(() => import("@/modules/validadores/validador-xml/ValidadorXml"))
};

export const registeredToolSlugs = Object.keys(toolModules);

export function ToolModuleRenderer({ tool }: ToolModuleProps) {
  const Module = toolModules[tool.href];

  if (!Module) {
    throw new Error(`Nenhum módulo foi registrado para ${tool.href}.`);
  }

  return <Module tool={tool} />;
}
