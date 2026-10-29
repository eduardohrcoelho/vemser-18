package Task01.exercicio02;

public class Carro extends Veiculo{
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public void setQuantidadePortas(int quantidadePortas) {
        this.quantidadePortas = quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    public void setTemArCondicionado(boolean temArCondicionado) {
        this.temArCondicionado = temArCondicionado;
    }

    // Regra de imposto para carro: 10% sobre o preço base e adicional de 500,00 no imposto caso tenha ar condicionado.
    @Override
    public double calcularImposto(){
        double imposto = this.getPrecoBase() * 0.10;

        if (this.temArCondicionado) {
            imposto += 500.0; // Adiciona R$ 500,00 ao imposto
        }

        return imposto;
    }
}
