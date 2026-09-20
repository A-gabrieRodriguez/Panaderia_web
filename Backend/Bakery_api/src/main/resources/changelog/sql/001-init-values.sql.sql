-- liquibase formatted sql

-- changeset gabriel:1789086908742-1
CREATE TABLE customer
(
    id       UUID NOT NULL,
    name     VARCHAR(255),
    email    VARCHAR(255),
    password VARCHAR(255),
    phone    VARCHAR(255),
    address  VARCHAR(255),
    CONSTRAINT pk_customer PRIMARY KEY (id)
);

-- changeset gabriel:1789086908742-2
CREATE TABLE employee_bakery
(
    id       UUID NOT NULL,
    name     VARCHAR(255),
    email    VARCHAR(255),
    password VARCHAR(255),
    phone    VARCHAR(255),
    address  VARCHAR(255),
    role_id  UUID,
    CONSTRAINT pk_employee_bakery PRIMARY KEY (id)
);

-- changeset gabriel:1789086908742-3
CREATE TABLE product
(
    id           UUID             NOT NULL,
    name_product VARCHAR(255),
    description  VARCHAR(255),
    category     VARCHAR(255),
    image        VARCHAR(255),
    price        DOUBLE PRECISION NOT NULL,
    stock        INTEGER          NOT NULL,
    CONSTRAINT pk_product PRIMARY KEY (id)
);

-- changeset gabriel:1789086908742-4
CREATE TABLE role
(
    role_id          UUID NOT NULL,
    role_name        VARCHAR(255),
    role_description VARCHAR(255),
    CONSTRAINT pk_role PRIMARY KEY (role_id)
);

-- changeset gabriel:1789086908742-5
CREATE TABLE sales
(
    id_sales           UUID NOT NULL,
    price_total        FLOAT,
    date_sales         VARCHAR(255),
    product            VARCHAR(255),
    costumer           VARCHAR(255),
    customer_id        UUID,
    employee_bakery_id UUID,
    CONSTRAINT pk_sales PRIMARY KEY (id_sales)
);

-- changeset gabriel:1789086908742-6
CREATE TABLE sales_details
(
    id_sales_details UUID NOT NULL,
    product_name     VARCHAR(255),
    quantity         INTEGER,
    unit_price       FLOAT,
    total_price      FLOAT,
    product_id       UUID,
    sales_id         UUID,
    CONSTRAINT pk_sales_details PRIMARY KEY (id_sales_details)
);

-- changeset gabriel:1789086908742-7
ALTER TABLE employee_bakery
    ADD CONSTRAINT FK_EMPLOYEE_BAKERY_ON_ROLE FOREIGN KEY (role_id) REFERENCES role (role_id);

-- changeset gabriel:1789086908742-8
ALTER TABLE sales_details
    ADD CONSTRAINT FK_SALES_DETAILS_ON_PRODUCT FOREIGN KEY (product_id) REFERENCES product (id);

-- changeset gabriel:1789086908742-9
ALTER TABLE sales_details
    ADD CONSTRAINT FK_SALES_DETAILS_ON_SALES FOREIGN KEY (sales_id) REFERENCES sales (id_sales);

-- changeset gabriel:1789086908742-10
ALTER TABLE sales
    ADD CONSTRAINT FK_SALES_ON_CUSTOMER FOREIGN KEY (customer_id) REFERENCES customer (id);

-- changeset gabriel:1789086908742-11
ALTER TABLE sales
    ADD CONSTRAINT FK_SALES_ON_EMPLOYEE_BAKERY FOREIGN KEY (employee_bakery_id) REFERENCES employee_bakery (id);

