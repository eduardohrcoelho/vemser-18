package Task01.exercicio04;

public class ContaPoupanca extends ContaBancaria{
    private double taxaRendimento;

    public ContaPoupanca(String titular, int numeroConta, double saldo, double taxaRendimento) {
        super(titular, numeroConta, saldo);
        this.taxaRendimento = taxaRendimento;
    }

    public void renderRendimento(){
        double rendimento = this.getSaldo() * (taxaRendimento / 100);
        this.depositar(rendimento);
        System.out.println("Rendimento de " + taxaRendimento + "% aplicado com sucesso!");
    }
}
