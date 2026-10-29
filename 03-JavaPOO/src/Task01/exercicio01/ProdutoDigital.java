package Task01.exercicio01;

public class ProdutoDigital extends Produto{
    private double tamanhoArquivoMB;
    private double taxaPorMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB, double taxaPorMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
        this.taxaPorMB = taxaPorMB;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public void setTamanhoArquivoMB(double tamanhoArquivoMB) {
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public double getTaxaPorMB() {
        return taxaPorMB;
    }

    public void setTaxaPorMB(double taxaPorMB) {
        this.taxaPorMB = taxaPorMB;
    }

    @Override
    public double calcularPrecoFinal() {
        return this.getPrecoBase() + (this.tamanhoArquivoMB * this.taxaPorMB);
    }
}
