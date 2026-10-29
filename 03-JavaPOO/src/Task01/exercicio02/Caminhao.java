package Task01.exercicio02;

public class Caminhao extends Veiculo{
    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public void setCapacidadeCargaToneladas(double capacidadeCargaToneladas) {
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    public void setQuantidadeEixos(int quantidadeEixos) {
        this.quantidadeEixos = quantidadeEixos;
    }


    // Regra de imposto para caminhão: 5% sobre o preço base do caminhão, 100,00 adicionais para cada tonelada de capacidade e 150,00 adicionais por eixo.
    @Override
    public double calcularImposto(){
        double impostoBase = this.getPrecoBase() * 0.05;

        double taxaCarga = this.capacidadeCargaToneladas * 100.0;

        double taxaEixos = this.quantidadeEixos * 150.0;

        return impostoBase + taxaCarga + taxaEixos;
    }
}
