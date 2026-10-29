package Task01.exercicio01;

public class ProdutoPromocional extends Produto{
    private double descontoPercentual;

    public ProdutoPromocional(String nome, double precoBase, double descontoPercentual) {
        super(nome, precoBase);
        this.descontoPercentual = descontoPercentual;
    }

    public double getDescontoPercentual() {
        return descontoPercentual;
    }

    public void setDescontoPercentual(double descontoPercentual) {
        this.descontoPercentual = descontoPercentual;
    }

    @Override
    public double calcularPrecoFinal(){
        double precoOriginal = this.getPrecoBase();
        double valorDoDesconto = precoOriginal*(this.descontoPercentual/100);

        return precoOriginal - valorDoDesconto;
    }

}
