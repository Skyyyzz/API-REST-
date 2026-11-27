CREATE DATABASE IF NOT EXISTS dbCliente;
USE dbCliente;

CREATE TABLE IF NOT EXISTS tbDadosCliente (
    codCli INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100),
    cpf CHAR(14),
    email VARCHAR(100),
    telCel CHAR(10),
    PRIMARY KEY (codCli)
);
show tables;
desc tbDadosCliente;

insert into tbDadosCliente(nome, cpf, email, telCel) values
('Ana Clara Souza', '123.456.789-01', 'ana.souza@email.com', '9876543210'),
('Bruno Henrique Silva', '234.567.890-12', 'brunosilva@gmail.com', '9912345678'),
('Carla Mendes Oliveira', '345.678.901-23', 'carlaoliveira@gmail.com', '9765432109'),
('Diego Almeida Santos', '456.789.012-34', 'diegosantos@gmail.com', '9811122334'),
('Elena Ferreira Costa', '567.890.123-45', 'elenacosta@gmail.com', '9944556677');

select * from tbDadosCliente;
select * from tbDadosCliente where email like '%o%';
select *from tbDadosCliente where codCli = 4;

--Alterando dados com put
--update tbDadosCliente set nome = ?, cpf = ?, email = ?, telCel = ?;

--Apagando com delete
delete from tbDadosCliente where codCli = ?