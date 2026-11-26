import java.util.Scanner;

public class ControleAbastecimento {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // variáveis de cada abastecimento
        String combustivel;
        double litros, preco, valor;

        // contadores
        int qtdAlcool = 0, qtdGasolina = 0, qtdDiesel = 0, qtdTotal = 0;

        // acumuladores
        double totalLitros = 0, totalDinheiro = 0;

        // maior abastecimento do dia
        double maiorValor = 0;

        // flag de parada
        boolean continuar = true;

        System.out.println("=== CONTROLE DE ABASTECIMENTO ===");

        while (continuar) {
            System.out.print("\nCombustível [A] Álcool [G] Gasolina [D] Diesel [S] Sair: ");
            combustivel = sc.next();

            if (combustivel.equalsIgnoreCase("S")) {
                continuar = false;
            } else if (combustivel.equalsIgnoreCase("A")
                    || combustivel.equalsIgnoreCase("G")
                    || combustivel.equalsIgnoreCase("D")) {

                // repete a pergunta enquanto o valor for inválido
                do {
                    System.out.print("Quantidade de litros: ");
                    litros = sc.nextDouble();
                    if (litros <= 0) {
                        System.out.println("Digite um número maior que zero.");
                    }
                } while (litros <= 0);

                do {
                    System.out.print("Preço do litro: ");
                    preco = sc.nextDouble();
                    if (preco <= 0) {
                        System.out.println("Digite um número maior que zero.");
                    }
                } while (preco <= 0);

                valor = litros * preco;

                // conta qual combustível foi usado
                if (combustivel.equalsIgnoreCase("A")) {
                    qtdAlcool++;
                } else if (combustivel.equalsIgnoreCase("G")) {
                    qtdGasolina++;
                } else {
                    qtdDiesel++;
                }

                qtdTotal++;
                totalLitros += litros;
                totalDinheiro += valor;

                if (valor > maiorValor) {
                    maiorValor = valor;
                }

                // %.2f mostra o número com 2 casas decimais
                System.out.printf("Total a pagar: R$ %.2f%n", valor);

            } else {
                System.out.println("Opção inválida.");
            }
        }

        System.out.println("\n=== RESUMO DO DIA ===");

        if (qtdTotal == 0) {
            System.out.println("Nenhum abastecimento registrado.");
        } else {
            System.out.println("Abastecimentos: " + qtdTotal);
            System.out.println("Álcool: " + qtdAlcool + " | Gasolina: " + qtdGasolina + " | Diesel: " + qtdDiesel);
            System.out.printf("Litros vendidos: %.2f%n", totalLitros);
            System.out.printf("Faturamento: R$ %.2f%n", totalDinheiro);
            System.out.printf("Média por abastecimento: R$ %.2f%n", totalDinheiro / qtdTotal);
            System.out.printf("Maior abastecimento: R$ %.2f%n", maiorValor);

            // combustível mais usado
            if (qtdAlcool > qtdGasolina && qtdAlcool > qtdDiesel) {
                System.out.println("Mais usado: Álcool");
            } else if (qtdGasolina > qtdAlcool && qtdGasolina > qtdDiesel) {
                System.out.println("Mais usado: Gasolina");
            } else if (qtdDiesel > qtdAlcool && qtdDiesel > qtdGasolina) {
                System.out.println("Mais usado: Diesel");
            } else {
                System.out.println("Mais usado: houve empate");
            }
        }

        sc.close();
    }
}
