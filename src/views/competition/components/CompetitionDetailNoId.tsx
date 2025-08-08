import { Button, Col, DatePicker, Form, Input, notification, Popover, Row, Select, Spin } from "antd";
import { ArrowLeftOutlined, MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { Competition, CompetitionFormValues, CompetitionType } from "@/hooks/competition/types";
import { useNavigate } from "react-router-dom";
import { APP_BASE_URL } from "@/constants";
import { Currency } from "@/recoils";
import { CurrencyIcon } from "@/components";
import { COMPETITION_TYPES } from "@/hooks/competition/constants";
import { isInteger, toNumber, toString } from "lodash";
import TextArea from "antd/lib/input/TextArea";
import { Market } from "@/hooks/markets/useMarkets";
import { useEffect, useState } from "react";
import moment from "moment";
import BigNumber from "bignumber.js";

const { RangePicker } = DatePicker;

interface Props {
    mutateFunction?: any,
    initFormValue?: CompetitionFormValues
    isLoading?: Boolean
    mode: "detail" | "create" | "edit",
    currencies: Currency[],
    markets: Market[],
}

export function CompetitionDetailNoId({ mutateFunction, initFormValue, isLoading, mode, currencies, markets }: Props) {
    const navigate = useNavigate();
    const [form] = Form.useForm();

    const [competitionCurrencyId, setCompetitionCurrencyId] = useState<string | undefined>(undefined);
    const [competitionType, setCompetitionType] = useState<CompetitionType | undefined>(undefined);
    const [competitionRewardCurrencyId, setCompetitionRewardCurrencyId] = useState<string | undefined>(undefined);
    const [totalAwards, setTotalAwards] = useState<String>("0");
    markets = markets.filter((market) => market.base_unit === competitionCurrencyId || market.quote_unit === competitionCurrencyId);

    useEffect(() => {
        if (!competitionCurrencyId) setCompetitionCurrencyId(initFormValue?.currencyId);
        if (!competitionRewardCurrencyId) setCompetitionRewardCurrencyId(initFormValue?.rewardCurrencyId);
        if (!competitionType) setCompetitionType(initFormValue?.type);
        if (initFormValue?.awards) {
            const total = initFormValue.awards.reduce((acc: BigNumber, award: any) => {
                return acc.plus(award.prize);
            }, new BigNumber(0));
            setTotalAwards(total.toString());
        }
    }, [initFormValue]);

    useEffect(() => {
        if (initFormValue) {
            initFormValue.time = [moment(initFormValue.startDate), moment(initFormValue.endDate)];
        }
        form.setFieldsValue(initFormValue);
    }, [initFormValue]);

    function renderButton() {
        switch (mode) {
            case "create": return (
                <Button
                    type="primary"
                    htmlType="submit"
                    style={{ position: "absolute", right: 0 }}
                >Create +</Button>
            );

            case "edit": return (
                <Button
                    type="primary"
                    htmlType="submit"
                    style={{ position: "absolute", right: 0 }}
                >Confirm edit</Button>
            );

            default: return (<></>);
        }
    }

    function handleSubmit(values: any) {
        const competitionDetail: CompetitionFormValues = {
            ...values,
            startDate: values.time[0].format(),
            endDate: values.time[1].format(),
            awards: values.awards.map((award: any, index: number) => ({
                rank: index + 1,
                prize: award.prize,
            })),
            marketIds: values.marketIds && values.marketIds.join(','),
        };
        delete competitionDetail.time;
        delete competitionDetail.totalAwards;

        mutateFunction(competitionDetail, {
            onSuccess() {
                notification.success({
                    message: "Operation success",
                })
                if (mode === "create") form.resetFields();
            },
            onError: (error) => {
                notification.error({
                    message: "Operation failed",
                    description: error.message,
                })
            },
        });
    };

    if (isLoading) return (
        <div className=' min-h-screen flex items-center justify-center'>
            <Spin />
        </div>
    );

    return (
        <>
            <Row>
                <Col><ArrowLeftOutlined onClick={() => navigate(-1)} /></Col>
                {mode === 'detail' && <Button
                    style={{ position: "absolute", right: 50 }}
                    type="primary"
                    onClick={() => navigate(
                        `/${APP_BASE_URL}/competitions/edit/${initFormValue?.id}`,
                        { state: 'Coin List Edit' }
                    )}
                >Go to Edit</Button>}
            </Row>
            <fieldset disabled={!mutateFunction}>
                <Form
                    onFinish={handleSubmit}
                    form={form}
                    layout="vertical"
                    scrollToFirstError={{ behavior: 'smooth', block: 'center' }}
                >
                    <Row justify="center" style={{marginTop: 30}}>
                        <Col span={7}>
                            <Form.Item
                                label='Currency'
                                name='currencyId'
                                rules={[{ required: true, message: "Please fill out this field"}]}
                            >
                                <Select
                                    placeholder='Select currency'
                                    showSearch
                                    disabled={mode === 'detail'}
                                    onChange={(value) => {setCompetitionCurrencyId(value)}}
                                >
                                    {currencies?.map((curr) => (
                                        <Select.Option key={curr.id} value={curr.id}>
                                            <div className='flex items-center'>
                                                <CurrencyIcon
                                                    currency_id={curr.id}
                                                    isCircle
                                                    style={{
                                                        marginRight: '0.5rem',
                                                    }}
                                                />
                                                <span> {curr.id.toLocaleUpperCase()}</span>
                                            </div>
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={1}/>
                        <Col span={7}>
                            <Form.Item
                                label="Reward currency"
                                name="rewardCurrencyId"
                                rules={[{ required: true, message: "Please fill out this field"}]}
                            >
                                <Select
                                    placeholder='Select currency'
                                    showSearch
                                    disabled={mode === 'detail'}
                                    onChange={(value) => {setCompetitionRewardCurrencyId(value)}}
                                >
                                    {currencies?.map((curr) => (
                                        <Select.Option key={curr.id} value={curr.id}>
                                            <div className='flex items-center'>
                                                <CurrencyIcon
                                                    currency_id={curr.id}
                                                    isCircle
                                                    style={{
                                                        marginRight: '0.5rem',
                                                    }}
                                                />
                                                <span> {curr.id.toLocaleUpperCase()}</span>
                                            </div>
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={1}/>
                        <Col span={7}>
                            <Form.Item
                                label='Competition type'
                                name='type'
                                rules={[
                                    { required: true, message: "Please fill out this field"},
                                ]}
                            >
                                <Select
                                    placeholder='Select competition type'
                                    onChange={(value) => {setCompetitionType(value)}}
                                >
                                    {COMPETITION_TYPES.map((type) => (
                                        <Select.Option key={type} value={type}>
                                            {type}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row justify="center">
                        <Col span={7}>
                            <Form.Item
                                label="Banner url"
                                name="bannerUrl"
                                rules={[
                                    { required: true, message: "Please fill out this field"},
                                    { type: "url", message: "This field must contain a url"},
                                ]}
                            >
                                <Input placeholder="Enter banner url"/>
                            </Form.Item>
                        </Col>
                        <Col span={1}/>
                        <Col span={7}>
                            <Form.Item
                                label="Market ids"
                                name="marketIds"
                                rules={[
                                    { required: competitionType === "trade", message: "Please fill out this field" },
                                    { validator: () => {
                                        if (competitionCurrencyId && competitionType) return Promise.resolve();
                                        return Promise.reject("Please select currency and type first");
                                    }}
                                ]}
                            >
                                <Select
                                    mode="multiple"
                                    allowClear
                                    style={{ width: '100%' }}
                                    placeholder="Please select markets"
                                    disabled={competitionType !== "trade" || !competitionCurrencyId}
                                >
                                    {markets.map((market) => (
                                        <Select.Option key={market.id} value={market.id}>
                                            {market.name}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={1}/>
                        <Col span={7}>
                            <Form.Item
                                label='Time'
                                name='time'
                                rules={[
                                    { required: true, message: "Please fill out this field"},
                                ]}
                            >
                                <RangePicker style={{ width: "100%" }} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row justify="center">
                        <Col span={23}>
                            <Form.Item
                                label="Title"
                                name="title"
                                rules={[{ required: true, message: "Please fill out this field"}]}
                            >
                                <Input placeholder="Enter title"/>
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row justify="center">
                        <Col span={23}>
                            <Form.Item
                                label="Description"
                                name="description"
                            >
                                <TextArea readOnly={!mutateFunction} rows={4} placeholder=""/>
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item label="Awards" name="awards">
                        <div style={{ marginBottom: 10 }}>Total Awards: {totalAwards.toString()}</div>
                        <Row style={{height: "24px"}}>
                            <Col span={4}>
                                <Form.Item label="Ranks" />
                            </Col>
                            <Col span={1}></Col>
                            <Col span={18}>
                                <Form.Item label="Prize" />
                            </Col>
                        </Row>
                        <Form.List name={"awards"}>
                            {(fields, {add, remove}) => (
                                <>
                                    {fields.map((field, index) => (
                                        <Row key={field.key}>
                                            <Col span={4}>
                                                <Form.Item
                                                    name={[field.name, "rank"]}
                                                    // rules={[
                                                    //     { required: true, message: "Please fill out this field"},
                                                    // ]}
                                                >
                                                    <Input defaultValue={toString(index + 1)} readOnly/>
                                                </Form.Item>
                                            </Col>
                                            <Col span={1}></Col>
                                            <Col span={15}>
                                                <Form.Item
                                                name={[field.name, "prize"]}
                                                style={{ paddingRight: 10 }}
                                                rules={[
                                                    { required: true, message: "Please fill out this field" },
                                                    { validator: (_, value) => {
                                                        value = toNumber(value);
                                                        if (value > 0) return Promise.resolve();
                                                        return Promise.reject("This field must be a positive number");
                                                    }},
                                                ]}
                                            >
                                                    <Input type="number" placeholder="Enter prize" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={3}>
                                                <Input value={competitionRewardCurrencyId?.toUpperCase() ?? "reward currency"} readOnly/>
                                            </Col>
                                            <Col span={1}>
                                                <MinusCircleOutlined onClick={() => remove(field.name)} style={{padding: "13px 5px"}}/>
                                            </Col>
                                        </Row>
                                    ))}
                                    <Form.Item>
                                    <Button
                                        type='dashed'
                                        onClick={() => add()}
                                        block
                                        icon={<PlusOutlined />}
                                    >Add field</Button>
                                </Form.Item>
                                </>
                            )}
                        </Form.List>
                    </Form.Item>
                    <Form.Item>
                        {renderButton()}
                    </Form.Item>
                    <Form.Item name="id" style={{display: "none"}} />
                </Form>
            </fieldset>
        </>
    );
}